import { FactoryProvider, ModuleMetadata } from "@nestjs/common";
import { ClientOptions } from "kafka-connect-client";

export type KafkaConnectModuleOptions = {
  clientOptions: ClientOptions;
  global?: boolean;
};

export type KafkaConnectAsyncModuleOptions = Pick<ModuleMetadata, "imports"> & {
  useFactory: (...args: any[]) => ClientOptions | Promise<ClientOptions>;
  inject?: FactoryProvider<ClientOptions>["inject"];
  global?: boolean;
};
