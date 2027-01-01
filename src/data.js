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
    id:'agent', challenge:"Manual infrastructure provisioning required repeated configuration and validation across AWS environments.", category:'AI & Infrastructure', title:'AI-assisted infrastructure provisioning',
    description:'An architecture-to-infrastructure workflow that translates requirements into validated, reusable Terraform and CloudFormation configurations.',
    metric:'~60% estimated manual effort reduction', tags:['Terraform','AWS','Kiro','REST APIs'],
    steps:['Requirements','AI orchestration','Golden modules','Validation'],
    details:'Integrated helper scripts and REST APIs to coordinate validation, configuration and orchestration. The workflow applies standardized modules and automated validation, reducing manual provisioning effort by an estimated 60%.',
    outcome:'Used across 10+ AWS environments, with estimated manual effort savings of 60%.',
    icon:'sparkles'
  },
  {
    id:'modules', challenge:"Infrastructure needed consistent, reusable patterns across services and multiple AWS environments.", category:'Infrastructure as Code', title:'Reusable Terraform golden modules',
    description:'Designed standardized infrastructure modules and architecture-driven templates to deliver consistent, maintainable AWS environments.',
    metric:'25 AWS services covered', tags:['Terraform','AWS','Golden modules'], steps:['Architecture','Module selection','Plan','Deploy'],
    details:'Developed 10+ reusable Terraform golden modules and standardized templates covering 25 AWS services, from compute and networking to security, storage, data and application integration. Managed infrastructure across 30+ AWS accounts and environments.',
    outcome:'25 AWS services covered by reusable infrastructure patterns across 30+ AWS accounts and environments.',
    icon:'layers'
  },
  {
    id:'delivery', challenge:"Infrastructure, database and application releases required coordinated delivery across development, QA and production.", category:'Continuous Delivery', title:'Enterprise CI/CD automation',
    description:'Automated database releases, Amazon MWAA DAG synchronization and application deployments across development, QA and production.',
    metric:'20+ CI/CD pipelines', tags:['Jenkins','GitHub Actions','MWAA','SQL'],
    steps:['Commit','Build & checks','Deploy','Monitor'],
    details:'Managed 20+ Jenkins and GitHub Actions pipelines for infrastructure, database and application deployments. Supported the Amazon MWAA upgrade from 2.5.1 to 2.10.3 and automated DAG synchronization to S3.',
    outcome:'Manage 9–10 enterprise applications, with up to 5 applications released to production per week.',
    icon:'workflow'
  },
  {
    id:'cost', challenge:"Idle non-production resources incurred unnecessary runtime costs.", category:'Cloud Operations', title:'Intelligent resource scheduling',
    description:'Automated scheduled start and stop of non-production AWS resources to minimize idle infrastructure costs.',
    metric:'~$500 / month saved', tags:['Ansible','AWS','Automation'],
    steps:['Schedule','Playbook','Resource state','Savings'],
    details:'Developed Ansible playbooks to automate start/stop routines for non-production environments, reducing unnecessary resource runtime while maintaining operational workflows.',
    outcome:'Approximately $500 per month in reduced cloud infrastructure costs.',
    icon:'chart'
  },
  {
    id:'security', challenge:"AWS services and configuration baselines contained security findings that required remediation.", category:'DevSecOps', title:'AWS security & vulnerability remediation',
    description:'Strengthened AWS infrastructure security by remediating findings across services and configuration baselines.',
    metric:'300+ vulnerabilities remediated', tags:['AWS','IAM','Security Hub','S3','ECS','Redshift'],
    steps:['Assess','Prioritize','Remediate','Validate'],
    details:'Remediated findings involving S3 bucket policies, least-privilege IAM, ECS read-only root filesystems, Redshift TLS enforcement and RDS parameter groups; supported Security Hub remediation.',
    outcome:'Remediated 300+ security vulnerabilities.',
    icon:'shield'
  },
  {
    id:'migration', challenge:"Repositories needed to transition to GitHub Cloud while maintaining governance and coordination across teams.", category:'Platform Engineering', title:'GitHub Cloud repository migration',
    description:'Supported the transition of repositories from GitHub Enterprise to GitHub Cloud and coordinated governance activities.',
    metric:'30+ repositories migrated', tags:['GitHub Enterprise','GitHub Cloud','Git','Governance'],
    steps:['Plan','Coordinate','Migrate','Verify'],
    details:'Coordinated repository migration activities with the platform and application teams, supporting repository governance during the transition.',
    outcome:'Supported migration of 30+ repositories to GitHub Cloud.',
    icon:'workflow'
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


export const awards = [
  {name:'ACE Catalyst Award', category:'Production delivery', group:'Delivery & automation', icon:'rocket', description:'Recognized for the successful production go-live of a reinsurance application.'},
  {name:'ACE Award', category:'Workflow improvement', group:'Team & workflows', icon:'clipboard', description:'Recognized for implementing a Confluence intake form to streamline workflows.'},
  {name:'Tech Star of the Month', category:'AI & automation', group:'Delivery & automation', icon:'sparkles', description:'Recognized for creating an AI agent to automate infrastructure provisioning.'},
  {name:'Friend in Need Award', category:'Teamwork', group:'Team & workflows', icon:'handshake', description:'Recognized for supporting team members and providing assistance wherever needed.'}
];

