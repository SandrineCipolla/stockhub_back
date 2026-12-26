import { rootSecurityAuthenticationMiddleware } from '@utils/logger';
import express from 'express';
import passport from 'passport';
import { ITokenPayload } from 'passport-azure-ad';

interface AzureB2CTokenPayload extends ITokenPayload {
  emails?: string[];
  error_description?: string;
}

interface AuthenticatedUser {
  userID: { value: number; empty: boolean };
}

export function authenticationMiddleware(
  req: express.Request,
  res: express.Response,
  next: express.NextFunction
) {
  rootSecurityAuthenticationMiddleware.info('Authenticating user ...');

  passport.authenticate(
    'oauth-bearer',
    { session: false },
    (err: Error | null, user: AuthenticatedUser | false, info: AzureB2CTokenPayload) => {
      if (err) {
        rootSecurityAuthenticationMiddleware.error('Authentication error:', err.message);
        // Les refus d'authentification passent par `user === false` : `err` est une panne
        // technique (base de données, etc.), qui ne doit pas être présentée comme un 401.
        return res.status(500).json({ error: 'Internal Server Error' });
      }
      if (!user) {
        rootSecurityAuthenticationMiddleware.error(
          'User not authenticated, returning 401 — reason: {info}',
          { info: JSON.stringify(info) }
        );
        return res.status(401).json({ error: 'Unauthorized' });
      }
      if (info) {
        if (!info.emails || info.emails.length === 0) {
          rootSecurityAuthenticationMiddleware.error('No email found in token info');
          return res.status(401).json({ error: 'No email found in token' });
        }
        req.authInfo = info;
        req.userID = info.emails[0];
        rootSecurityAuthenticationMiddleware.info(
          'Authentication successful, proceeding to next middleware - {oid}',
          { oid: info.emails[0] }
        );
        return next();
      }
    }
  )(req, res, next);
}
