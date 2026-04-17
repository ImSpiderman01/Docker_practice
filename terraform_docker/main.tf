# This block searches AWS for the most recent Amazon Linux 2023 image
data "aws_ami" "amazon_linux_2023" {
  most_recent = true
  owners      = ["amazon"]

  filter {
    name   = "name"
    values = ["al2023-ami-*-x86_64"] # This looks for the 2023 version
  }
}

# 1. Security Group to open ports
resource "aws_security_group" "docker_practice_sg" {
  name        = "docker-practice-sg"
  description = "Allow SSH and App Ports"

  ingress {
    from_port   = 22
    to_port     = 22
    protocol    = "tcp"
    cidr_blocks = ["0.0.0.0/0"]
  }

  ingress {
    description = "User Service"
    from_port   = 3000
    to_port     = 3000
    protocol    = "tcp"
    cidr_blocks = ["0.0.0.0/0"]
  }

  ingress {
    description = "Product Service"
    from_port   = 3001
    to_port     = 3001
    protocol    = "tcp"
    cidr_blocks = ["0.0.0.0/0"]
  }

  ingress {
    description = "Gateway UI"
    from_port   = 3003
    to_port     = 3003
    protocol    = "tcp"
    cidr_blocks = ["0.0.0.0/0"]
  }

  egress {
    from_port   = 0
    to_port     = 0
    protocol    = "-1"
    cidr_blocks = ["0.0.0.0/0"]
  }
}

# 2. EC2 Instance with Auto-Installation (User Data)
resource "aws_instance" "docker_server" {
  ami                    = data.aws_ami.amazon_linux_2023.id
  instance_type          = var.instance_type # References variables.tf
  key_name               = var.key_name      # References variables.tf
  vpc_security_group_ids = [aws_security_group.docker_practice_sg.id]

  user_data = <<-EOF
              #!/bin/bash
              dnf update -y
              dnf install -y docker
              systemctl start docker
              systemctl enable docker
              usermod -aG docker ec2-user
              
              # Install Docker Compose
              curl -L "https://github.com/docker/compose/releases/latest/download/docker-compose-$(uname -s)-$(uname -m)" -o /usr/local/bin/docker-compose
              chmod +x /usr/local/bin/docker-compose
              EOF

  tags = {
    Name = "Docker-Practice-Server"
  }
}

# 3. Output the IP so you don't have to look it up
output "public_ip" {
  value = aws_instance.docker_server.public_ip
}