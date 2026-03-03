export const idlFactory = ({ IDL }) => {
  return IDL.Service({
    'checkBalance' : IDL.Func([], [IDL.Float64], ['query']),
    'compoundInterest' : IDL.Func([], [], ['oneway']),
    'greet' : IDL.Func([IDL.Text], [IDL.Text], ['query']),
    'topUP' : IDL.Func([IDL.Float64], [IDL.Float64], []),
    'withdraw' : IDL.Func([IDL.Float64], [IDL.Float64], []),
  });
};
export const init = ({ IDL }) => { return []; };
