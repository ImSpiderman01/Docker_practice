# Cloud & Containers Practice
A simple microservices practice project using Node.js, Docker Compose, and Terraform (AWS EC2).  
It includes three services:
- `User_service` (port `3000`) - returns team member data
- `Product_service` (port `3001`) - returns project metadata
- `Gateway_service` (port `3003`) - fetches both services and renders a single HTML dashboard
## Project Structure
```text
skilltest-practice/
├── User_service/
├── Product_service/
├── Gateway_service/
├── docker-compose.yml
└── terraform_docker/
    ├── provider.tf
    ├── variables.tf
    ├── terraform.tfvars
    └── main.tf
Architecture
Gateway_service calls:
http://user-service:3000/api/users
http://product-service:3001/product
Gateway combines responses and serves a styled HTML UI at /.
Services and Endpoints
User Service
Path: User_service/index.js
Port: 3000
Endpoint: GET /api/users
Response: JSON array of users (id, name, role, skills)
Product Service
Path: Product_service/index.js
Port: 3001
Endpoint: GET /product
Response: JSON object with project details (name, version, deadline, status)
Gateway Service
Path: Gateway_service/index.js
Port: 3003
Endpoint: GET /
Behavior: Calls User + Product services and renders a dashboard UI.
Run with Docker Compose
Prerequisites
Docker
Docker Compose
Start all services
docker compose up --build
Access app
Open: http://localhost:3003

Stop services
docker compose down
Terraform (AWS EC2 for Docker host)
Terraform configuration is in terraform_docker/.

What it creates
Latest Amazon Linux 2023 AMI
Security group opening:
22 (SSH)
3000 (User Service)
3001 (Product Service)
3003 (Gateway UI)
EC2 instance with Docker and Docker Compose installed via user_data
Output: instance public IP
Current variables
From terraform.tfvars:

region = "ap-south-1"
instance_type = "t3.small"
key_name = "All_practice"
Terraform commands
cd terraform_docker
terraform init
terraform plan
terraform apply
After apply, note the public_ip output.

Notes
Service names in docker-compose.yml are used as internal hostnames (user-service, product-service).
.gitignore currently excludes:
node_modules/
.terraform/
*.tfstate*
terraform.tfvars
.env
.DS_Store