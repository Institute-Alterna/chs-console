import { WorkOS } from '@workos-inc/node';

const workos = new WorkOS(process.env.WORKOS_API_KEY!, {
  clientId: process.env.WORKOS_CLIENT_ID!,
});

export async function sendCode(email: string) {
  return workos.userManagement.createMagicAuth({ email });
}

export async function verifyCode(email: string, code: string) {
  const { user } = await workos.userManagement.authenticateWithMagicAuth({
    clientId: process.env.WORKOS_CLIENT_ID!,
    code,
    email,
  });
  return user;
}
