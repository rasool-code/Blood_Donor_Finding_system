from django.db import models


class Donor(models.Model):
    name = models.CharField(max_length=100)
    email = models.EmailField()
    phone = models.CharField(max_length=20)
    blood_group = models.CharField(max_length=5)
    city = models.CharField(max_length=50)
    age = models.IntegerField()

    gender = models.CharField(max_length=10)

   

    def __str__(self):
        return self.name


class BloodRequest(models.Model):
    patient_name = models.CharField(max_length=100)
    blood_group = models.CharField(max_length=5)
    units_required = models.IntegerField()
    phone = models.CharField(max_length=20)
    hospital = models.CharField(max_length=200)

    def __str__(self):
        return self.patient_name