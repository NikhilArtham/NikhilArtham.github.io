export const profile = {
  name: 'Artham Nikhil',
  email: 'nikhil.artham29@gmail.com',
  github: 'https://github.com/NikhilArtham',
  linkedin: 'https://www.linkedin.com/in/artham-nikhil',
  location: 'Hyderabad, India',
  employer: 'Accenture',
  start: 'Feb 2024'
};

export const projects = [
  {
    id:'agent', category:'AI & Infrastructure', title:'AI-assisted infrastructure provisioning',
    description:'An architecture-to-infrastructure workflow that translates requirements into validated, reusable Terraform and CloudFormation configurations.',
    metric:'10+ AWS environments', tags:['Terraform','AWS','Kiro','REST APIs'],
    steps:['Requirements','AI orchestration','Golden modules','Validation'],
    details:'Integrated helper scripts and REST APIs to coordinate validation, configuration and orchestration. The workflow applies standardized modules and patterns, reducing provisioning time from hours to minutes and accelerating reviews.',
    outcome:'Used for real project provisioning across 10+ AWS environments.',
    icon:'sparkles'
  },
  {
    id:'modules', category:'Infrastructure as Code', title:'Reusable Terraform golden modules',
    description:'Designed standardized infrastructure modules and architecture-driven templates to deliver consistent, maintainable AWS environments.',
    metric:'Reusable by design', tags:['Terraform','AWS','VPC','IAM'], steps:['Architecture','Module selection','Plan','Deploy'],
    details:'Built end-to-end infrastructure configurations using modular patterns. Configured core networking components such as subnets, route tables and security groups to support secure, scalable application environments.',
    outcome:'Improved consistency, scalability and maintainability across environments.',
    icon:'layers'
  },
  {
    id:'delivery', category:'Continuous Delivery', title:'Enterprise CI/CD automation',
    description:'Automated database releases, Amazon MWAA DAG synchronization and application deployments across development, QA and production.',
    metric:'6+ enterprise applications', tags:['Jenkins','GitHub Actions','MWAA','SQL'],
    steps:['Commit','Build & checks','Deploy','Monitor'],
    details:'Implemented automated pipelines with Terraform, Jenkins and GitHub Actions; partnered with development, QA and platform teams to coordinate production releases and incident prevention.',
    outcome:'Managed production deployments for 6+ enterprise applications.',
    icon:'workflow'
  },
  {
    id:'cost', category:'Cloud Operations', title:'Intelligent resource scheduling',
    description:'Automated scheduled start and stop of non-production AWS resources to minimize idle infrastructure costs.',
    metric:'~$500 / month saved', tags:['Ansible','AWS','Automation'],
    steps:['Schedule','Playbook','Resource state','Savings'],
    details:'Developed Ansible playbooks to automate start/stop routines for non-production environments, reducing unnecessary resource runtime while maintaining operational workflows.',
    outcome:'Approximately $500 per month in reduced cloud infrastructure costs.',
    icon:'chart'
  }
];

export const skillGroups = [
  {"name":"Cloud Services","icon":"cloud","skills":["AWS","EC2","ECS","EKS","Lambda","S3","EFS","VPC","RDS","Aurora","DynamoDB","AWS Batch","Step Functions","EventBridge","SQS","SNS","Glue","DMS","CloudWatch","Athena","IAM","KMS","Secrets Manager","Systems Manager","ElastiCache","MWAA (Airflow)","Redshift","API Gateway","CloudFront","Route 53","Auto Scaling","CloudTrail","Security Hub","AWS Organizations","EBS","Azure (basic knowledge)"]},
  {"name":"Infrastructure as Code","icon":"layers","skills":["Terraform","CloudFormation","Ansible","Terraform modules","Remote state & locking","Multi-account provisioning","Terraform workspaces","Terragrunt","Ansible Vault"]},
  {"name":"Containers & Orchestration","icon":"container","skills":["Docker","Kubernetes","Amazon EKS","Amazon ECS","Helm","Docker Compose","Kubernetes RBAC","Ingress","Container troubleshooting"]},
  {"name":"CI/CD & DevOps","icon":"workflow","skills":["GitHub Actions","AWS CodePipeline","AWS CodeBuild","Jenkins","Git","GitOps","JFrog Artifactory","Amazon ECR","Multibranch pipelines","Reusable workflows"]},
  {"name":"Programming & Scripting","icon":"terminal","skills":["Python","Boto3","Bash","PowerShell","SQL","YAML","JSON","AWS CLI","REST APIs"]},
  {"name":"Monitoring & Observability","icon":"activity","skills":["Amazon CloudWatch","Prometheus","Grafana","Alertmanager","CloudWatch Logs","Dashboards","Metric Alarms","Amazon Athena","CloudWatch Logs Insights"]},
  {"name":"Security & Compliance","icon":"shield","skills":["IAM","AWS KMS","Secrets Manager","SSM Parameter Store","Prisma Cloud","Checkmarx","Apiiro","SAST findings analysis","SCA findings analysis","SSL/TLS","Vulnerability remediation","S3 bucket policies","IAM policy management","Security Hub","HashiCorp Vault","Infrastructure security hardening","Encryption at rest & in transit"]},
  {"name":"Networking","icon":"network","skills":["Amazon VPC","Public/private subnets","NAT Gateways","Security Groups","VPC Endpoints","ALB","NLB","CIDR","Route tables","Internet Gateway","NACL","VPC Peering","Transit Gateway","DNS","Route 53","PrivateLink"]},
  {"name":"Databases","icon":"database","skills":["MySQL","PostgreSQL","Amazon Redshift","Amazon Aurora","DynamoDB"]},
  {"name":"AI-Assisted Engineering","icon":"sparkles","skills":["Kiro","Claude","GitHub Copilot","AI agent development","Prompt engineering","MCP","AI-assisted IaC generation","Architecture-to-infrastructure automation","AI workflow orchestration"]},
  {"name":"Operations & ITSM","icon":"operations","skills":["ServiceNow","Incident Management","Production Support","Linux","Cost optimization","Resource scheduling","Change management","High availability","Jira","Confluence","SRE practices"]}
];

export const certs = [
  {issuer:'Amazon Web Services', name:'AWS Certified Cloud Practitioner', code:'AWS · Foundational', mark:'AWS'},
  {issuer:'Amazon Web Services', name:'AWS Certified Solutions Architect – Associate', code:'AWS · Associate', mark:'AWS'},
  {issuer:'HashiCorp', name:'HashiCorp Certified: Terraform Associate', code:'HashiCorp · Associate', mark:'TF'}
];
