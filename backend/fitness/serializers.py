from rest_framework import serializers
from .models import Activity, Nutrition, Goal, UserProfile


class UserProfileSerializer(serializers.ModelSerializer):
    user_username = serializers.CharField(source='user.username', read_only=True)

    class Meta:
        model = UserProfile
        fields = ['id', 'user', 'user_username', 'age', 'gender', 'height', 'weight']


class ActivitySerializer(serializers.ModelSerializer):
    user_username = serializers.CharField(source='user.username', read_only=True)

    class Meta:
        model = Activity
        fields = [
            'id',
            'user',
            'user_username',
            'activity_type',
            'duration',
            'distance',
            'calories_burned',
            'date',
        ]


class NutritionSerializer(serializers.ModelSerializer):
    user_username = serializers.CharField(source='user.username', read_only=True)

    class Meta:
        model = Nutrition
        fields = [
            'id',
            'user',
            'user_username',
            'meal_type',
            'food_item',
            'quantity',
            'calories',
            'date',
        ]


class GoalSerializer(serializers.ModelSerializer):
    user_username = serializers.CharField(source='user.username', read_only=True)

    class Meta:
        model = Goal
        fields = [
            'id',
            'user',
            'user_username',
            'goal_type',
            'target_value',
            'progress',
            'deadline',
        ]