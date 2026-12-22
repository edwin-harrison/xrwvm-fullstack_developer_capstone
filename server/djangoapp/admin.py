# from django.contrib import admin
# from .models import related models


# Register your models here.
from django.contrib import admin
from .models import CarMake, CarModel

# Registering models with their respective admins
admin.site.register(CarMake)
admin.site.register(CarModel)

# Display CarModel records inline within CarMake
class CarModelInline(admin.TabularInline):
    model = CarModel
    extra = 1


# Customize CarModel administration
class CarModelAdmin(admin.ModelAdmin):
    list_display = ('name', 'car_make')
    list_filter = ('car_make',)


# Customize CarMake administration
class CarMakeAdmin(admin.ModelAdmin):
    inlines = [CarModelInline]
    list_display = ('name', 'description')

