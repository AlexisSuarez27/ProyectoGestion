pipeline {
  agent any
  stages {
    stage('Instalar') { steps { sh 'npm ci' } }
    stage('Verificar') { steps { sh 'npm run check' } }
    stage('Pruebas') { steps { sh 'npm test' } }
  }
}
