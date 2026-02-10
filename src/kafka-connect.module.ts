import { DynamicModule, Module } from "@nestjs/common";
import { ClientOptions, KafkaConnectClient } from "kafka-connect-client";
import { CLIENT_OPTIONS } from "./tokens";
import {
  KafkaConnectAsyncModuleOptions,
  KafkaConnectModuleOptions,
} from "./types";

@Module({
  imports: [],
  providers: [
    {
      provide: KafkaConnectClient,
      useFactory: (clientOptions: ClientOptions) => {
        return new KafkaConnectClient(clientOptions);
      },
      inject: [CLIENT_OPTIONS],
    },
  ],
  exports: [KafkaConnectClient],
})
export class KafkaConnectModule {
  static forRoot(options: KafkaConnectModuleOptions): DynamicModule {
    const { clientOptions, global } = options;

    return {
      module: KafkaConnectModule,
      providers: [
        {
          provide: CLIENT_OPTIONS,
          useValue: clientOptions,
        },
      ],
      global,
    };
  }

  static forRootAsync(options: KafkaConnectAsyncModuleOptions): DynamicModule {
    const { imports, useFactory, inject, global } = options;

    return {
      module: KafkaConnectModule,
      imports: imports ?? [],
      providers: [
        {
          provide: CLIENT_OPTIONS,
          useFactory,
          inject,
        },
      ],
      global: global,
    };
  }
}
