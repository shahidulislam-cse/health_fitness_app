from django.contrib import admin
from .models import UserProfile, Activity, Nutrition, Goal


admin.site.register(UserProfile)
admin.site.register(Activity)
admin.site.register(Nutrition)
admin.site.register(Goal)
