import { Reflector } from "@nestjs/core";
import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from "@nestjs/common";

@Injectable()
export class UploadGuard implements CanActivate {
  constructor(
    private reflector: Reflector,
  ) { }

  canActivate(context: ExecutionContext): any {
    const request = context.switchToHttp().getRequest();

    const uploadTokenUuid = request.headers['x-upload-token-uuid'];

    if (!uploadTokenUuid || uploadTokenUuid !== process.env.X_UPLOAD_TOKEN_UUID)
      throw new UnauthorizedException();

    return uploadTokenUuid;
  }
}
