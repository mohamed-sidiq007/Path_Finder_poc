pipeline {
    agent any
    options {
        timeout(time: 25, unit: 'MINUTES')
    }
    environment {
        // general variables
        AWS_DEFAULT_REGION = "${params.AWS_DEFAULT_REGION}"
        AWS_ACCOUNT_ID = "${params.AWS_ACCOUNT_ID}"
        AWS_ECR_REPO = "${params.AWS_ECR_REPO}"
        AWS_DOCKER_REGISTRY = "${AWS_ACCOUNT_ID}.dkr.ecr.${AWS_DEFAULT_REGION}.amazonaws.com"
        AWS_SECRET_NAME = "${params.AWS_SECRET_NAME}"
        AWS_SECRET_KEYNAME = "${params.AWS_SECRET_KEYNAME}"
        NEXT_PUBLIC_API_URL= "${NEXT_PUBLIC_API_URL}"
        NEXT_PUBLIC_WEBSOCKET_URL = "${NEXT_PUBLIC_WEBSOCKET_URL}"

        

        //rolling deployment variables
        AWS_ECS_CLUSTER = "${params.AWS_ECS_CLUSTER}"
        AWS_ECS_SERVICE = "${params.AWS_ECS_SERVICE}"
        AWS_TASKDEF_NAME = "${params.AWS_TASKDEF_NAME}"
        AWS_TASKDEF_FILE_NAME = "${params.AWS_TASKDEF_FILE_NAME}"


        //Blue-Green deployment variables
        AWS_CODEDEPLOY_APP_NAME = "${params.AWS_CODEDEPLOY_APP_NAME}"
        AWS_CODEDEPLOY_DG_NAME = "${params.AWS_CODEDEPLOY_DG_NAME}"
        AWS_S3_BUCKET_NAME = "${params.AWS_S3_BUCKET_NAME}"
        JOB_NAME = "${params.JOB_NAME}"

        //slack
        SLACK_CHANNEL_NAME = "${params.SLACK_CHANNEL_NAME}"
        SLACK_TOKEN_ID = "${params.SLACK_TOKEN_ID}"

        // ECS Deployment Retry Parameters
        ECS_WAIT_MAX_ATTEMPTS = "${params.AWS_ATTEMPT}"
        ECS_WAIT_DELAY = "${params.AWS_DELAY}"  // Delay in seconds between retries


        AWS_DIR = "${WORKSPACE}/.aws-tmp"
        ROLE_ARN = "${params.ROLE_ARN}" 
        SESSION_NAME='Jenkins-session'
        AWS_PROFILE="default"
        AWS_CREDENTIALS_FILE = "${AWS_DIR}/credentials"

        BRANCH_NAME = "${params.BRANCH_NAME}"
        IMAGE_TAG = "${env.GIT_COMMIT}".take(5).replaceAll("[^a-zA-Z0-9]", "")
        JENKINS_URL = "https://jenkins.bitcotapps.com/job/${env.JOB_NAME}/${env.BUILD_NUMBER}/"
    }

    stages {
        stage('Pipeline Started') {
            steps {
                script {
                    slackSend channel: "${env.SLACK_CHANNEL_NAME}",
                              color: 'warning',
                              message: "Pipeline '${env.JOB_NAME}' has started.",
                              tokenCredentialId: "${env.SLACK_TOKEN_ID}"
                }
            }
        }


        // stage('Setting Up the Environment') {
        //     steps {
        //         script {
        //             echo "Branch Name: ${env.BRANCH_NAME}"
        //             if (env.BRANCH_NAME == 'staging') {
        //                 echo "Using firstorg profile for staging environment"
        //                 env.AWS_PROFILE = 'FirstOrgProfile'
        //             } 
        //             else if (env.BRANCH_NAME == 'master') {
        //                 env.AWS_PROFILE = 'SecondOrgProfile'
        //                 echo "Using secondorg profile for production environment."
        //             } 
        //             else {
        //                 error "Unsupported branch: ${env.BRANCH_NAME}"
        //             }
        //         }
        //     }
        // }


        stage('Setup AWS Directory') {
            steps {
                sh "rm -rf ${AWS_DIR} && mkdir -p ${AWS_DIR}"
            }
        }

        // stage('Get Instance Credentials & Assume Role') {
        //     steps {
        //         script {
        //             // Create a temp file for storing credentials to avoid console output
        //             def tempFile = "${AWS_DIR}/temp.json"
                    
        //             // Fetch instance metadata credentials to temp file
        //             sh """
        //                 curl -s http://169.254.169.254/latest/meta-data/iam/security-credentials/SSM_ROLE > ${tempFile}
        //             """
                    
        //             // Read credentials from file
        //             def instanceCreds = readJSON file: tempFile
                    
        //             // Write credentials file without echoing to console
        //             writeFile file: AWS_CREDENTIALS_FILE, text: """[default]
        //             aws_access_key_id = ${instanceCreds.AccessKeyId}
        //             aws_secret_access_key = ${instanceCreds.SecretAccessKey}
        //             aws_session_token = ${instanceCreds.Token}
        //             """
                    
        //             // Assume role and write output to temp file
        //             sh """
        //                 AWS_SHARED_CREDENTIALS_FILE=${AWS_CREDENTIALS_FILE} \
        //                 aws sts assume-role \
        //                     --role-arn ${ROLE_ARN} \
        //                     --role-session-name ${SESSION_NAME} \
        //                     --output json > ${tempFile}
        //             """
                    
        //             // Read new credentials from file
        //             def newCreds = readJSON file: tempFile
                    
        //             // Write new credentials without echoing
        //             writeFile file: AWS_CREDENTIALS_FILE, text: """[default]
        //             aws_access_key_id = ${newCreds.Credentials.AccessKeyId}
        //             aws_secret_access_key = ${newCreds.Credentials.SecretAccessKey}
        //             aws_session_token = ${newCreds.Credentials.SessionToken}
        //             """
                    
        //             // Clean up temp file
        //             sh "rm -f ${tempFile}"
        //         }
        //     }
        // }

        // stage('Verify AWS Access') {
        //     steps {
        //         sh "AWS_SHARED_CREDENTIALS_FILE=${AWS_CREDENTIALS_FILE} aws sts get-caller-identity"
        //     }
        // }

        stage('Creating environment variables') {
            steps {
                sh '''
                echo "NEXT_PUBLIC_GRAPHQL_API_URL=$NEXT_PUBLIC_GRAPHQL_API_URL" > .env
                echo "NEXT_PUBLIC_STREAM_API_KEY=$NEXT_PUBLIC_STREAM_API_KEY" >> .env
                echo "NEXT_PUBLIC_STREAM_API_SECRET=$NEXT_PUBLIC_STREAM_API_SECRET" >> .env
                echo "NEXT_PUBLIC_FIREBASE_API_KEY=$NEXT_PUBLIC_FIREBASE_API_KEY" >> .env
                echo "NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=$NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN" >> .env
                echo "NEXT_PUBLIC_FIREBASE_DATABASE_URL=$NEXT_PUBLIC_FIREBASE_DATABASE_URL" >> .env
                echo "NEXT_PUBLIC_FIREBASE_PROJECT_ID=$NEXT_PUBLIC_FIREBASE_PROJECT_ID" >> .env
                echo "NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=$NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET" >> .env
                echo "NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=$NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID" >> .env
                echo "NEXT_PUBLIC_FIREBASE_APP_ID=$NEXT_PUBLIC_FIREBASE_APP_ID" >> .env
                echo "NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID=$NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID" >> .env
                cat .env
                '''
            }
        }

        stage('Build & Push Docker Image') {
            steps {
                script {
                    sh '''
                    export AWS_SHARED_CREDENTIALS_FILE=${AWS_CREDENTIALS_FILE}
                    export AWS_CONFIG_FILE=${AWS_CREDENTIALS_FILE} 
                    unset AWS_PROFILE
                    aws ecr get-login-password --region $AWS_DEFAULT_REGION | \
                    docker login --username AWS --password-stdin ${AWS_ACCOUNT_ID}.dkr.ecr.${AWS_DEFAULT_REGION}.amazonaws.com 
                    docker build -t $AWS_DOCKER_REGISTRY/$AWS_ECR_REPO:$IMAGE_TAG .
                    docker push $AWS_DOCKER_REGISTRY/$AWS_ECR_REPO:$IMAGE_TAG
                    '''
                }
            }
        }

        stage('ECS Deployment - Staging') {
            when {
                expression { env.BRANCH_NAME == 'stage' }
            }
            steps {
                script {
                    sh '''
                    #!/bin/bash
                    set -e
                    export AWS_SHARED_CREDENTIALS_FILE=${AWS_CREDENTIALS_FILE}
                    export AWS_CONFIG_FILE=${AWS_CREDENTIALS_FILE} 
                    unset AWS_PROFILE

                    ls -alhtr

                    perl -pi -e "s/IMAGE_TAG/$IMAGE_TAG/g" "$AWS_TASKDEF_FILE_NAME"
                    LATEST_TD_REVISION=$(aws ecs register-task-definition --profile "$AWS_PROFILE"  --cli-input-json file://"$AWS_TASKDEF_FILE_NAME" | jq -r '.taskDefinition.revision')

                    aws ecs update-service \
                        --cluster "$AWS_ECS_CLUSTER" \
                        --service "$AWS_ECS_SERVICE" \
                        --task-definition "$AWS_TASKDEF_NAME:$LATEST_TD_REVISION" \
                        --profile "$AWS_PROFILE"

                    # Retry logic for services-stable
                    attempts=0
                    success=false
                    while [ $attempts -lt $ECS_WAIT_MAX_ATTEMPTS ]; do
                        aws ecs wait services-stable \
                            --cluster "$AWS_ECS_CLUSTER" \
                            --services "$AWS_ECS_SERVICE" \
                            --profile "$AWS_PROFILE" \
                            --region "$AWS_DEFAULT_REGION" && success=true && break
                        attempts=$((attempts + 1))
                        echo "Attempt $attempts failed, retrying in $ECS_WAIT_DELAY seconds..."
                        sleep $ECS_WAIT_DELAY
                    done

                    if [ "$success" != "true" ]; then
                        echo "Max attempts exceeded for waiting for services-stable."
                        exit 1
                    fi
                    '''
                }
            }
        }

        stage('ECS Deployment - Production') {
            when {
                expression { env.BRANCH_NAME == 'master' }
            }
            steps {
                script {
                    sh '''
                    #!/bin/bash
                    set -e
                    export AWS_SHARED_CREDENTIALS_FILE=${AWS_CREDENTIALS_FILE}
                    export AWS_CONFIG_FILE=${AWS_CREDENTIALS_FILE} 
                    unset AWS_PROFILE              

                    perl -pi -e "s/IMAGE_TAG/$IMAGE_TAG/g" "$AWS_TASKDEF_FILE_NAME"

                    perl -pi -e "s/JOB_NAME/$JOB_NAME/g" deployment-file.json 
                    perl -pi -e "s/AWS_S3_BUCKET_NAME/$AWS_S3_BUCKET_NAME/g" deployment-file.json 
                    perl -pi -e "s/AWS_CODEDEPLOY_APP_NAME/$AWS_CODEDEPLOY_APP_NAME/g" deployment-file.json 
                    perl -pi -e "s/AWS_CODEDEPLOY_DG_NAME/$AWS_CODEDEPLOY_DG_NAME/g" deployment-file.json 

                    LATEST_TD_REVISION=$(aws ecs register-task-definition --cli-input-json file://"$AWS_TASKDEF_FILE_NAME" | jq -r '.taskDefinition.revision')

                    perl -pi -e "s/LATEST_TD_REVISION/$LATEST_TD_REVISION/g" appspec.yaml 
                    perl -pi -e "s/AWS_DEFAULT_REGION/$AWS_DEFAULT_REGION/g" appspec.yaml 
                    perl -pi -e "s/AWS_ACCOUNT_ID/$AWS_ACCOUNT_ID/g" appspec.yaml 
                    perl -pi -e "s/AWS_TASKDEF_NAME/$AWS_TASKDEF_NAME/g" appspec.yaml 

                    aws s3 cp ./appspec.yaml s3://$AWS_S3_BUCKET_NAME/$JOB_NAME/appspec.yaml

                    # Create the deployment and capture the deployment ID
                    DEPLOYMENT_ID=$(aws deploy create-deployment \
                        --cli-input-json file://deployment-file.json \
                        --region "$AWS_DEFAULT_REGION" \
                        --profile "$AWS_PROFILE" \
                        --query "deploymentId" \
                        --output text)

                    echo "Deployment initiated with ID: $DEPLOYMENT_ID"

                    # Poll the deployment status until it reaches a final state
                    while true; do
                        STATUS=$(aws deploy get-deployment \
                            --deployment-id "$DEPLOYMENT_ID" \
                            --region "$AWS_DEFAULT_REGION" \
                            --profile "$AWS_PROFILE" \
                            --query "deploymentInfo.status" \
                            --output text)

                        echo "Current deployment status: $STATUS"

                        if [ "$STATUS" = "Succeeded" ]; then
                            echo "Deployment succeeded."
                            break
                        elif [ "$STATUS" = "Failed" ] || [ "$STATUS" = "Stopped" ]; then
                            echo "Deployment failed or was stopped."
                            exit 1
                        else
                            echo "Deployment in progress, waiting..."
                            sleep 30
                        fi
                    done
                    '''
                }
            }
        }
    }

    post {
        always {
            echo "Pipeline completed."
        }
        success {
            script {
                slackSend channel: "${env.SLACK_CHANNEL_NAME}",
                          color: 'good',
                          message: "Pipeline ${env.JOB_NAME} got succeeded!",
                          tokenCredentialId: "${env.SLACK_TOKEN_ID}"
            }
        }
        failure {
            script {
                slackSend channel: "${env.SLACK_CHANNEL_NAME}",
                          color: 'danger',
                          message: "Pipeline ${env.JOB_NAME} got failed! Check logs: ${env.JENKINS_URL}",
                          tokenCredentialId: "${env.SLACK_TOKEN_ID}"
            }
        }
    }
}