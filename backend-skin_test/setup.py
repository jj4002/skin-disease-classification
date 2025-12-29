from setuptools import setup
import PyInstaller.__main__

PyInstaller.__main__.run([
    'src/main.py',
    '--name=DermaApp',
    '--windowed',
    '--add-data=assets;assets',
    '--add-data=models;models',
    '--icon=assets/icons/app.ico',  # Thêm icon nếu có
    '--clean'
])

setup(
    name="DermaApp",
    version="1.0.0",
    description="Dermatology Disease Detection Application",
    author="TramDangCoder",
    packages=['src', 'src.ui', 'src.database', 'src.model', 'src.utils'],
    install_requires=[
        'PyQt6==6.7.0',
        'mysql-connector-python==8.4.0',
        'numpy==1.26.4',
        'torch==2.4.0', 
        'torchvision==0.19.0', 
        'bcrypt==4.2.0',
    ]
)