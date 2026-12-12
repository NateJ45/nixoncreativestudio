// Safe to edit by hand
// =============================================================================
// mail-skin - how THIS site's email looks (PORTS.md card 234)
// =============================================================================
// Per site, on purpose: it is not one of the shared files, so a rebrand happens
// here and nowhere else. The shared mail files ask this object first and use
// their own plain look for anything it leaves out. Empty means the starter look.
//
//   contact           the contact form's notification to the site owner
//
// A skin's renderer must escape everything a visitor typed, and return a plain
// text twin. Keep imports relative with .ts endings and no '@/' aliases, so
// node --test can load the files that import this one.
// =============================================================================
import type { CleanSubmission, Notification } from './contact-submission.ts';

export interface MailSkin {
  contact?: (s: CleanSubmission, siteName: string) => Notification;
}

export const mailSkin: MailSkin = {};
