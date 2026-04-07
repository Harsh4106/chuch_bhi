from django.shortcuts import render,redirect
from core.models import *
from django.contrib import messages

# Create your views here.
# ========================  Home Page  ===========================
def home(request):
    return render(request, 'home.html')


# ========================  Login Page  ===========================
def login_view(request):
    if request.method == 'POST':
        username = request.POST.get('username')
        password = request.POST.get('password')
        
        try:
            user = User.objects.filter(username=username, password=password).last()
            if user is not None:
                request.session['user_id']= user.id
                request.session['user_role'] = user.role
                if user.role == 'user':
                    return redirect('dashboard')
                elif user.role == 'admin':
                    return redirect('admin_dashboard')
            else:
                messages.error(request, 'Invalid Credentials')
        except User.DoesNotExist:
            messages.error(request, 'User does not exist')
    return render(request, 'home.html')


# ========================  register Page  ========================
def register_view(request):
    if request.method == 'POST':
        username = request.POST.get('username')
        email = request.POST.get('email')
        password = request.POST.get('password')
        role = request.POST.get('role')
        print(username,password,email,password, role)
        
        if User.objects.filter(username=username).exists():
            messages.error(request, "User already exits")
        else:
            user = User(
                username=username,
                email=email,
                password=password,
                role=role,
            )
            user.save()
            messages.success(request, 'Registration successfully')
            return redirect('home')
    return render(request, 'home.html')


# ========================  Logout Page  =======================
def logout_view(request):
    request.session.flush()
    return redirect('login')


# ========================  Dashboard Page  ====================
def dashboard(request):
    return render(request, 'dashboard.html')
