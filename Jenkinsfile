pipeline {
  agent any
  stages {
    stage('Instalar') { steps { sh 'npm ci' } }
    stage('Verificar') { steps { sh 'npm run check' } }
    stage('Pruebas Node') { steps { sh 'npm test' } }
    stage('Pruebas Maven independientes') {
      steps { dir('inventario-maven') { sh 'mvn -B test' } }
    }
  }
}
