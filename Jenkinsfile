pipeline {
    agent {
        docker { image 'node:18' } // Runs inside Node 18 container (has npm pre-installed)
    }

    stages {
        stage('Checkout') {
            steps {
                git url: 'https://github.com/anshiii20/my-pipeline-app.git', branch: 'main'
            }
        }

        stage('Build') {
            steps {
                sh 'npm install'
            }
        }

        stage('Test') {
            steps {
                sh 'npm test'
            }
        }

        stage('SonarQube Analysis') {
            steps {
                withSonarQubeEnv('MySonarQube') {
                    sh '''
                        npx sonar-scanner \
                          -Dsonar.projectKey=my-pipeline-app \
                          -Dsonar.sources=. \
                          -Dsonar.host.url=http://sonarqube:9000
                    '''
                }
            }
        }

        stage('Quality Gate') {
            steps {
                timeout(time: 1, unit: 'MINUTES') {
                    waitForQualityGate abortPipeline: true
                }
            }
        }

        stage('Deploy') {
            steps {
                sh 'echo "Deploying application..."'
            }
        }
    }
}

