from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework import status

from .models import Task
from .serializers import TaskSerializer


# CREATE TASK
@api_view(['POST'])
def create_task(request):

    serializer = TaskSerializer(data=request.data)

    if serializer.is_valid():

        serializer.save()

        return Response(
            serializer.data,
            status=status.HTTP_201_CREATED
        )

    return Response(
        serializer.errors,
        status=status.HTTP_400_BAD_REQUEST
    )


# GET ALL TASKS
@api_view(['GET'])
def get_tasks(request):

    tasks = Task.objects.all().order_by('-created_at')

    serializer = TaskSerializer(tasks, many=True)

    return Response(serializer.data)


# GET ONE TASK
@api_view(['GET'])
def get_task(request, pk):

    try:
        task = Task.objects.get(pk=pk)

    except Task.DoesNotExist:
        return Response(
            {"message": "Task not found"},
            status=status.HTTP_404_NOT_FOUND
        )

    serializer = TaskSerializer(task)

    return Response(serializer.data)


# UPDATE TASK
@api_view(['PUT'])
def update_task(request, pk):

    try:
        task = Task.objects.get(pk=pk)

    except Task.DoesNotExist:
        return Response(
            {"message": "Task not found"},
            status=status.HTTP_404_NOT_FOUND
        )

    serializer = TaskSerializer(
        task,
        data=request.data
    )

    if serializer.is_valid():

        serializer.save()

        return Response(serializer.data)

    return Response(
        serializer.errors,
        status=status.HTTP_400_BAD_REQUEST
    )


# DELETE TASK
@api_view(['DELETE'])
def delete_task(request, pk):

    try:
        task = Task.objects.get(pk=pk)

    except Task.DoesNotExist:
        return Response(
            {"message": "Task not found"},
            status=status.HTTP_404_NOT_FOUND
        )

    task.delete()

    return Response(
        {"message": "Task deleted successfully"},
        status=status.HTTP_200_OK
    )