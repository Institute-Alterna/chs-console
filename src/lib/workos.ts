import { WorkOS } from '@workos-inc/node';

let client: WorkOS | null = null;

// Create the WorkOS client only when it's first needed (at request time),
// not when this file loads — the build server has no secret keys.
function workos() {
  if (!client) {
    client = new WorkOS(process.env.WORKOS_API_KEY!, {
      clientId: process.env.WORKOS_CLIENT_ID!,
    });
  }
  return client;
}

export async function sendCode(email: string) {
  return workos().userManagement.createMagicAuth({ email });
}

export async function verifyCode(email: string, code: string) {
  const { user } = await workos().userManagement.authenticateWithMagicAuth({
    clientId: process.env.WORKOS_CLIENT_ID!,
    code,
    email,
  });
  return user;
}
