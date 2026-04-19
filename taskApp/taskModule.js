let taskModule = angular.module('taskApp',[])

taskModule.controller('taskCtrl',($scope,$http)=>{

    $scope.newTask = {}
    $scope.editStatus = false

    // READ
    $scope.readTask = ()=>{
        $http.get('/api/taskData').then((response)=>{
            $scope.task = response.data
        })
    }

    // ADD
    $scope.addNewStudent = (newTask)=>{
        $http.post('/api/addStudent',newTask).then((response)=>{
            $scope.msg = response.data.message
            $scope.newTask = {}
            $scope.readTask()
        })
    }

    // DELETE
    $scope.deleteStudent = (id)=>{
        $http.delete('/api/deleteStudent/'+id).then((response)=>{
            $scope.msg = response.data.message
            alert("deleted!")
            $scope.readTask()
        })
    }

    // EDIT
    $scope.edit = (item)=>{
        $scope.newTask = angular.copy(item)
        $scope.editStatus = true
    }

    // ✅ UPDATE (FIXED 🔥🔥🔥)
    $scope.updateStudent = (item)=>{

        $http.put('/api/updateStudent/'+item.studentid, item).then((response)=>{
            $scope.msg = response.data.message
            alert("update successfully")

            // 🔥 UI refresh
            $scope.readTask()

            $scope.editStatus = false
            $scope.newTask = {}
        })
    }

    // load data
    $scope.readTask()
})

