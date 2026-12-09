pipeline {
  agent any

  environment {
    IMAGE     = 'rumi1003/react-frontend'
    DOCKERHUB = credentials('dockerhub-creds')
  }

  triggers {
    pollSCM('* * * * *')
  }

  stages {
    stage('Checkout') {
      steps {
        checkout scm
      }
    }

    stage('Test') {
      steps {
        sh '''
          docker run --rm -u $(id -u):$(id -g) \
            -e npm_config_cache=/tmp/.npm \
            -v "$PWD":/app -w /app node:22-alpine \
            sh -c "npm ci && npm test"
        '''
      }
      post {
        always {
          junit 'test-results/junit.xml'
        }
      }
    }

    stage('Build') {
      steps {
        sh 'docker build -t $IMAGE:$BUILD_NUMBER -t $IMAGE:latest .'
      }
    }

    stage('Push') {
      steps {
        sh 'echo $DOCKERHUB_PSW | docker login -u $DOCKERHUB_USR --password-stdin'
        sh 'docker push $IMAGE:$BUILD_NUMBER'
        sh 'docker push $IMAGE:latest'
      }
    }

    stage('Deploy') {
      steps {
        sh 'docker rm -f react-live || true'
        sh 'docker run -d --name react-live -p 8095:80 $IMAGE:latest'
      }
    }
  }
}
