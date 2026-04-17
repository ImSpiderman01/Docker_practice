variable "region" {
  description = "The AWS region to deploy in"
  type        = string
}

variable "instance_type" {
  description = "The EC2 instance size"
  type        = string
}

variable "key_name" {
  description = "The name of the pre-existing AWS key pair"
  type        = string
}