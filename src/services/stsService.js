const { STSClient, GetCallerIdentityCommand } = require("@aws-sdk/client-sts");
const { fromIni } = require("@aws-sdk/credential-providers");

function createClient() {
  const profile = process.env.AWS_PROFILE || "kiro-student";
  const region = process.env.AWS_REGION || "us-east-1";

  return new STSClient({
    region,
    credentials: fromIni({ profile }),
  });
}

async function getCallerIdentity() {
  const client = createClient();
  const command = new GetCallerIdentityCommand({});
  const response = await client.send(command);

  return {
    accountId: response.Account,
    arn: response.Arn,
  };
}

module.exports = { getCallerIdentity };
