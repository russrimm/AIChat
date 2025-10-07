import { NextResponse } from 'next/server'

const getEnvVar = (key: string): string | undefined => {
  return process.env[key]
}

export async function GET() {
  const isAzure = !!getEnvVar('AZURE_API_KEY')
  const apiVersion = getEnvVar('AZURE_API_VERSION') || ''
  const model = getEnvVar('AZURE_MODEL') || ''
  
  // Parse available deployments from env var
  // Format: "deployment1:Display Name 1,deployment2:Display Name 2"
  let availableDeployments: Array<{ name: string; displayName: string }> = []
  let currentDeployment = getEnvVar('AZURE_DEFAULT_DEPLOYMENT') || 'default-deployment'
  
  if (isAzure && getEnvVar('AZURE_DEPLOYMENTS')) {
    availableDeployments = getEnvVar('AZURE_DEPLOYMENTS')!.split(',').map(item => {
      const [name, displayName] = item.trim().split(':')
      return {
        name: name.trim(),
        displayName: displayName?.trim() || name.trim()
      }
    })
  } else if (isAzure) {
    // Default deployments if not specified in environment
    availableDeployments = [
      { name: 'default-deployment', displayName: 'Default Model' }
    ]
  }

  return NextResponse.json({
    provider: isAzure ? 'azure' : 'openai',
    label: isAzure ? 'Azure OpenAI' : 'OpenAI',
    deployment: currentDeployment || undefined,
    model: model || undefined,
    apiVersion: apiVersion || undefined,
    availableDeployments: availableDeployments.length > 0 ? availableDeployments : undefined,
  })
}

export const dynamic = 'force-dynamic'