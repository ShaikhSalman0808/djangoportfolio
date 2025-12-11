from django.shortcuts import render, redirect
from django.core.mail import send_mail
from django.conf import settings
from django.contrib import messages

def index(request):
    return render(request, 'portfolio_app/index.html')

def send_email(request):
    if request.method == 'POST':
        name = request.POST.get('name')
        email = request.POST.get('email')
        message = request.POST.get('message')
        
        # Email subject
        subject = f'Portfolio Contact from {name}'
        
        # Email message
        email_message = f'''
        New contact form submission from your portfolio:
        
        Name: {name}
        Email: {email}
        
        Message:
        {message}
        '''
        
        # Send email
        try:
            send_mail(
                subject,
                email_message,
                settings.EMAIL_HOST_USER,  # From email
                ['salmanismail394@gmail.com'],  # Your email address
                fail_silently=False,
            )
            messages.success(request, 'Your message has been sent successfully!')
        except Exception as e:
            messages.error(request, 'There was an error sending your message. Please try again.')
        
    return redirect('index')
