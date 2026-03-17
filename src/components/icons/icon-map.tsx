import {
  Database,
  Palette,
  Move,
  Github,
  Linkedin,
  Mail,
  ExternalLink,
  Container,
  Code,
  Smartphone,
  Server,
  Cloud,
  Rocket
} from 'lucide-react';
import { ReactLogo } from '@/components/icons/react-logo';
import { NextjsLogo } from '@/components/icons/nextjs-logo';
import { NodejsLogo } from '@/components/icons/nodejs-logo';
import { TypescriptLogo } from '@/components/icons/typescript-logo';
import { GraphqlLogo } from '@/components/icons/graphql-logo';
import { JavaLogo } from '@/components/icons/java-logo';
import { SpringLogo } from '@/components/icons/spring-logo';
import { FlutterLogo } from '@/components/icons/flutter-logo';
import { DartLogo } from '@/components/icons/dart-logo';
import { FirebaseLogo } from './firebase-logo';
import { DockerLogo } from './docker-logo';
import { JavascriptLogo } from './javascript-logo';

export const iconMap = {
  react: ReactLogo,
  nextjs: NextjsLogo,
  typescript: TypescriptLogo,
  nodejs: NodejsLogo,
  graphql: GraphqlLogo,
  database: Database,
  palette: Palette,
  move: Move,
  github: Github,
  linkedin: Linkedin,
  mail: Mail,
  externalLink: ExternalLink,
  java: JavaLogo,
  spring: SpringLogo,
  flutter: FlutterLogo,
  dart: DartLogo,
  firebase: FirebaseLogo,
  docker: DockerLogo,
  javascript: JavascriptLogo,
  server: Server,
  mobile: Smartphone,
  cloud: Cloud,
  rocket: Rocket,
  code: Code,
  container: Container,
};

export type IconKey = keyof typeof iconMap;
