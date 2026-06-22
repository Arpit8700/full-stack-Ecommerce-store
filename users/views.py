from django.contrib.auth.models import User
from rest_framework.decorators import api_view
from rest_framework.response import Response

@api_view(['POST'])
def register_user(request):

    username = request.data.get("username")
    password = request.data.get("password")

    if User.objects.filter(username=username).exists():
        return Response({"error": "Username already exists"})

    user = User.objects.create_user(
        username=username,
        password=password
    )

    return Response({
        "message": "User Registered Successfully",
        "user_id": user.id
    })