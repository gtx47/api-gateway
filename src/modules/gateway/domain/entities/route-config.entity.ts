export interface PathRewrite {
  [pattern: string]: string;
}

export interface RouteConfigProps {
  name: string;
  prefix: string;
  target: string;
  pathRewrite: PathRewrite;
}

export class RouteConfig {
  public readonly name: string;
  public readonly prefix: string;
  public readonly target: string;
  public readonly pathRewrite: PathRewrite;

  constructor(props: RouteConfigProps) {
    const { name, prefix, target, pathRewrite } = props;

    if (!name || name.trim().length === 0) {
      throw new Error('RouteConfig: name requerido');
    }
    if (!prefix || !prefix.startsWith('/')) {
      throw new Error(`RouteConfig: prefix inválido para ${name}`);
    }
    if (!target || !/^https?:\/\//i.test(target)) {
      throw new Error(`RouteConfig: target inválido para ${name}`);
    }
    if (!pathRewrite || Object.keys(pathRewrite).length === 0) {
      throw new Error(`RouteConfig: pathRewrite requerido para ${name}`);
    }

    this.name = name;
    this.prefix = prefix;
    this.target = target;
    this.pathRewrite = pathRewrite;
  }
}
