import nodemailer from 'nodemailer';
import type { DeliverInvitation, InvitationMail } from './invitation-service';

export function invitationMessage(origin: string, mail: InvitationMail) {
  const name = mail.organization.replace(/[\u0000-\u001f\u007f]/g, ' ').trim();
  const role = mail.role.charAt(0) + mail.role.slice(1).toLowerCase();
  const url = origin + '/?view=invitation#' + mail.token;
  return {
    to: { name: '', address: mail.to },
    subject: 'Your invitation to TeaQL Workbench',
    text: [
      '@' + mail.inviter + ' invited you to join ' + name + ' as ' + role + '.',
      'Sign in with the GitHub account that has this verified email address, then review the invitation.',
      '', url, '',
      'The invitation expires on ' + mail.expiresAt + '. You only join if you accept.',
      'If you did not expect this invitation, ignore this message. Please do not forward the link.',
    ].join('\n'),
  };
}

export function invitationDelivery(origin: string, env: NodeJS.ProcessEnv = process.env): DeliverInvitation | undefined {
  const { IAM_SMTP_HOST: host, IAM_SMTP_USER: user, IAM_SMTP_PASSWORD: pass, IAM_INVITATION_FROM: from } = env;
  if (!host && !user && !pass && !from) return undefined;
  const port = Number(env.IAM_SMTP_PORT || 587);
  if (!host || !user || !pass || !from || ![465, 587, 25].includes(port)) {
    throw new Error('Incomplete invitation SMTP configuration');
  }
  const smtp = nodemailer.createTransport({ host, port, secure: port === 465, requireTLS: true,
    auth: { user, pass }, connectionTimeout: 8000, greetingTimeout: 8000, socketTimeout: 12000,
    disableFileAccess: true, disableUrlAccess: true });
  return async mail => {
    const result = await smtp.sendMail({ from, ...invitationMessage(origin, mail) });
    if (result.accepted.length !== 1) throw new Error('Invitation not accepted by SMTP');
  };
}
