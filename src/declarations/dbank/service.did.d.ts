import type { Principal } from '@dfinity/principal';
import type { ActorMethod } from '@dfinity/agent';
import type { IDL } from '@dfinity/candid';

export interface _SERVICE {
  'checkBalance' : ActorMethod<[], number>,
  'compoundInterest' : ActorMethod<[], undefined>,
  'greet' : ActorMethod<[string], string>,
  'topUP' : ActorMethod<[number], number>,
  'withdraw' : ActorMethod<[number], number>,
}
export declare const idlFactory: IDL.InterfaceFactory;
export declare const init: (args: { IDL: typeof IDL }) => IDL.Type[];
