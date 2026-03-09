pipeline {

    agent any

    options {
        timestamps()
    }

    stages {

        stage('Checkout Code') {
            steps {
                git branch: 'main',
                url: 'https://github.com/miteshsinghrajpurohit/Foodie-Fullstack-Application.git'
            }
        }

        stage('Verify Docker & Compose') {
            steps {
                sh '''
                docker --version
                docker compose version || docker-compose --version
                '''
            }
        }

        stage('Build Containers') {
            steps {
                sh '''
                docker compose build
                '''
            }
        }

        stage('Security Scan (Trivy)') {
            steps {
                sh '''
                trivy fs .
                '''
            }
        }

        stage('Deploy Application') {
            steps {
                sh '''
                docker compose down
                docker compose up -d
                '''
            }
        }

    }

    post {

        success {
            echo "Application deployed successfully"
        }

        failure {
            echo "Pipeline failed. Check logs."
        }

        always {
            cleanWs()
        }
    }
}