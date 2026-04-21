from django.db import models
from django.contrib.auth.models import User

# 1. User Profile Model
class UserProfile(models.Model):
   
    user = models.OneToOneField(User, on_delete=models.CASCADE)
    age = models.IntegerField()
    gender = models.CharField(max_length=10)
    height = models.DecimalField(max_digits=5, decimal_places=2)
    weight = models.DecimalField(max_digits=5, decimal_places=2)

    def __str__(self):
        return self.user.username

# 2. Activity Model
class Activity(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE)
    activity_type = models.CharField(max_length=50) 
    duration = models.IntegerField() 
    distance = models.DecimalField(max_digits=8, decimal_places=2, null=True, blank=True)
    calories_burned = models.DecimalField(max_digits=8, decimal_places=2)
    date = models.DateField(auto_now_add=True)

    def __str__(self):
        return f"{self.activity_type} - {self.user.username}"

# 3. Nutrition Model
class Nutrition(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE)
    meal_type = models.CharField(max_length=20) 
    food_item = models.CharField(max_length=255)
    quantity = models.DecimalField(max_digits=8, decimal_places=2)
    calories = models.DecimalField(max_digits=8, decimal_places=2)
    date = models.DateField(auto_now_add=True)

    def __str__(self):
        return f"{self.food_item} - {self.user.username}"

# 4. Goal Model
class Goal(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE)
    goal_type = models.CharField(max_length=50)
    target_value = models.DecimalField(max_digits=8, decimal_places=2)
    progress = models.DecimalField(max_digits=8, decimal_places=2, default=0)
    deadline = models.DateField()

    def __str__(self):
        return f"{self.goal_type} for {self.user.username}"