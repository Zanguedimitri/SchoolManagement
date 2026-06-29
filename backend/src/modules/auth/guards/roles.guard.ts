import { Injectable, CanActivate, ExecutionContext, ForbiddenException } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { Observable } from 'rxjs';
import { UserRole } from '../../users/entities/user.entity';
import { AuthenticatedUser } from '../strategies/jwt.strategy';
import { ROLES_KEY } from '../../../common/decorators/roles.decorator';

@Injectable()
export class RolesGuard implements CanActivate {
  constructor(private reflector: Reflector) {}

  canActivate(
    context: ExecutionContext,
  ): boolean | Promise<boolean> | Observable<boolean> {
    const requiredRoles = this.reflector.getAllAndOverride<UserRole[]>(ROLES_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);

    if (!requiredRoles) {
      return true;
    }

    const { user } = context.switchToHttp().getRequest<{ user: AuthenticatedUser }>();
    
    if (!user) {
      throw new ForbiddenException('Authentification requise');
    }

    if (!requiredRoles.includes(user.role)) {
      throw new ForbiddenException(
        `Acces refuse. Roles requis: ${requiredRoles.join(', ')}`
      );
    }

    return true;
  }
}
