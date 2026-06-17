from rest_framework import serializers
from .models import Donor, BloodRequest


class DonorSerializer(serializers.ModelSerializer):

    def validate_age(self, value):

        if value < 18:
            raise serializers.ValidationError(
                "Donor must be at least 18 years old."
            )

        if value > 65:
            raise serializers.ValidationError(
                "Donor age cannot exceed 65 years."
            )

        return value

    def validate_phone(self, value):

        if not value.isdigit():
            raise serializers.ValidationError(
                "Phone number must contain only digits."
            )

        if len(value) != 10:
            raise serializers.ValidationError(
                "Phone number must be exactly 10 digits."
            )

        return value

    class Meta:
        model = Donor
        fields = "__all__"


class BloodRequestSerializer(serializers.ModelSerializer):

    class Meta:
        model = BloodRequest
        fields = "__all__"