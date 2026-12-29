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
  {name:'Cloud', icon:'cloud', skills:['AWS','Azure','EC2','VPC','IAM','S3','RDS','EKS','Lambda','ELB','ASG','ElastiCache','Glue','KMS','Secrets Manager','SNS','MWAA','Step Functions','Batch','API Gateway','CloudFront']},
  {name:'IaC & Configuration', icon:'layers', skills:['Terraform','Ansible','Reusable modules','CloudFormation']},
  {name:'CI/CD & Containers', icon:'workflow', skills:['Jenkins','GitHub Actions','Git','GitHub','Docker','Kubernetes']},
  {name:'Observability', icon:'activity', skills:['Amazon CloudWatch','Grafana','Dashboards','Alarms','Root cause analysis']},
  {name:'Scripting & Data', icon:'terminal', skills:['Linux','PowerShell','MySQL','PostgreSQL','Amazon Redshift']},
  {name:'AI & Collaboration', icon:'sparkles', skills:['Kiro','GitHub Copilot','REST APIs','Jira','ServiceNow','Confluence']}
];

export const certs = [
  {issuer:'Amazon Web Services', name:'AWS Certified Cloud Practitioner', code:'AWS · Foundational', mark:'AWS'},
  {issuer:'Amazon Web Services', name:'AWS Certified Solutions Architect – Associate', code:'AWS · Associate', mark:'AWS'},
  {issuer:'HashiCorp', name:'HashiCorp Certified: Terraform Associate', code:'HashiCorp · Associate', mark:'TF'}
];
