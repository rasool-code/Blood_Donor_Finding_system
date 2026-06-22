from django.core.mail import send_mail
from django.conf import settings
from django.http import JsonResponse

from rest_framework.viewsets import ModelViewSet
from rest_framework.permissions import AllowAny
from rest_framework.decorators import api_view
from rest_framework.response import Response

from .models import Donor, BloodRequest
from .serializers import DonorSerializer, BloodRequestSerializer
from rest_framework.decorators import api_view, permission_classes

from django.contrib.auth.models import User
from django.contrib.auth import authenticate

from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import AllowAny
from rest_framework.response import Response
from rest_framework import status

from rest_framework_simplejwt.tokens import RefreshToken


@api_view(["POST"])
@permission_classes([AllowAny])
def register(request):

    username = request.data.get("username")
    email = request.data.get("email")
    password = request.data.get("password")

    if User.objects.filter(username=username).exists():
        return Response(
            {"message": "Username already exists"},
            status=status.HTTP_400_BAD_REQUEST
        )

    User.objects.create_user(
        username=username,
        email=email,
        password=password
    )

    return Response({
        "message": "User Registered Successfully"
    })


@api_view(["POST"])
@permission_classes([AllowAny])
def login(request):

    username = request.data.get("username")
    password = request.data.get("password")

    user = authenticate(
        username=username,
        password=password
    )

    if user:
        refresh = RefreshToken.for_user(user)

        return Response({
            "access": str(refresh.access_token),
            "refresh": str(refresh)
        })

    return Response(
        {"message": "Invalid Credentials"},
        status=status.HTTP_401_UNAUTHORIZED
    )



class DonorViewSet(ModelViewSet):
    queryset = Donor.objects.all()
    serializer_class = DonorSerializer
    permission_classes = [AllowAny]

    def perform_create(self, serializer):
        donor = serializer.save()

        try:
            print("Recipient email:", donor.email)

            send_mail(
                subject="Blood Donor Registration Successful",
                message=f"""
Hello {donor.name},

Thank you for registering as a blood donor.

Your registration has been completed successfully.

Donor Details:
Name: {donor.name}
Blood Group: {donor.blood_group}
City: {donor.city}
Phone: {donor.phone}

We appreciate your willingness to save lives.

Blood Donor Finder Team
                """,
                from_email=settings.DEFAULT_FROM_EMAIL,
                recipient_list=[donor.email],
                fail_silently=False,
            )

            print("EMAIL SENT SUCCESSFULLY")

        except Exception as e:
            print("EMAIL ERROR:", str(e))


class BloodRequestViewSet(ModelViewSet):
    queryset = BloodRequest.objects.all()
    serializer_class = BloodRequestSerializer
    permission_classes = [AllowAny]


class BloodRequestViewSet(ModelViewSet):
    queryset = BloodRequest.objects.all()
    serializer_class = BloodRequestSerializer
    permission_classes = [AllowAny]


def test_email(request):
    send_mail(
        "Blood Donor System Test",
        "Notification is working successfully!",
        "naniseetha9030@gmail.com",
        ["revathinana90@gmail.com"],
        fail_silently=False,
    )
    return JsonResponse({"message": "Email sent"})
@api_view(['POST'])
@permission_classes([AllowAny])
def register_donor(request):

    name = request.data.get("name")
    email = request.data.get("email")

    try:
        print("Sending email to:", email)   # <-- Add here

        send_mail(
            subject="Blood Donor Registration Successful",
            message=f"Hi {name}, you are registered successfully.",
            from_email=settings.DEFAULT_FROM_EMAIL,
            recipient_list=[email],
            fail_silently=False,
        )

        print("EMAIL SENT SUCCESSFULLY")     # <-- Add here

        email_sent = True

    except Exception as e:
        print("EMAIL ERROR:", str(e))        # <-- Add here

        email_sent = False

    return Response({
        "message": "Donor registered successfully",
        "name": name,
        "email": email,
        "email_sent": email_sent
    })


