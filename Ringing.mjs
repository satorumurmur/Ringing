/*!
 *                                                                                                                         (℠)
 *  # Ringing: Event Manager
 *
 *  * © Satoru Matsushima - https://github.com/satorumurmur/Ringing
 *  * Open source under the MIT license. - https://github.com/satorumurmur/Ringing/blob/main/LICENSE
 *
 */

export class Ringing {
    static PreRE = /^[\w\d]([\w\d-:]*[\w\d])?$/;
    static CEs = new Map();
    constructor(Pre = 'eve') {
        const _ = Ringing;
        if(!_.PreRE.test(Pre)) throw new Error('Ringing: Requires Well-formed Prefix: /^[\w\d]([\w\d-:]*[\w\d])?$/.test(Prefix) === true');
        if(!_.CEs.has(Pre)) _.CEs.set(Pre, this); else return console.log('Ringing: Returns Same-Prefixed Existing Instance.') || _.CEs.get(Pre);
        const NameRE = new RegExp('^' + Pre + ':[\\w\\d]([\\w\\d\\-:]*[\\w\\d])?$');
        const T_N_f_aEL = new Map();
        const T_N_f_bEL = new Map();
        this.add = (...Args) => { // [Target,] Name, fun, Opt
            for(let l = Args.length, i = 0; i < l; i++) if(Array.isArray(Args[i *= 1])) return Args[i].forEach(A => this.add(...Args.map((Arg, j) => j === i ? A : Arg)));
            const [Target, Name, fun, Opt] = typeof Args[0] === 'string' ? [document, ...Args] : Args;
            if(typeof Target !== 'object' || typeof fun !== 'function') return;
            if(!NameRE.test(Name)) return Target.addEventListener(Name, fun, Opt);
            const N_f_aEL = T_N_f_aEL.get(Target) || T_N_f_aEL.set(Target, new Map()).get(Target);
            const   f_aEL =   N_f_aEL.get(  Name) ||   N_f_aEL.set(  Name, new Map()).get(  Name);
            if(!f_aEL.has(fun)) Target.addEventListener(Name, f_aEL.set(fun, ({ detail }) => { if(Opt?.once) f_aEL.delete(fun); return fun.call(Target, detail); }).get(fun), Opt);
        };
        this.remove = (...Args) => { // [Target,] Name, fun, Opt
            for(let l = Args.length, i = 0; i < l; i++) if(Array.isArray(Args[i])) return Args[i].forEach(A => this.remove(...Args.map((Arg, j) => j === i ? A : Arg)));
            const [Target, Name, fun, Opt] = typeof Args[0] === 'string' ? [document, ...Args] : Args;
            if(typeof Target !== 'object' || typeof fun !== 'function') return;
            if(!NameRE.test(Name)) return Target.removeEventListener(Name, fun, Opt);
            const f_aEL = T_N_f_aEL.get(Target)?.get(Name);
            const aEL = f_aEL?.get(fun);
            if(aEL) f_aEL.delete(fun), Target.removeEventListener(Name, aEL, Opt);
        };
        this.bind = (...Args) => { // [Target,] Name, fun, Opt
            for(let l = Args.length, i = 0; i < l; i++) if(Array.isArray(Args[i])) return Args[i].forEach(A => this.bind(...Args.map((Arg, j) => j === i ? A : Arg)));
            const [Target, Name, fun, Opt] = typeof Args[0] === 'string' ? [document, ...Args] : Args;
            if(typeof Target !== 'object' || !NameRE.test(Name) || typeof fun !== 'function') return;
            const N_f_bEL = T_N_f_bEL.get(Target) || T_N_f_bEL.set(Target, new Map()).get(Target);
            const   f_bEL =   N_f_bEL.get(  Name) ||   N_f_bEL.set(  Name, new Map()).get(  Name);
            if(!f_bEL.has(fun)) f_bEL.set(fun, (detail) => { if(Opt?.once) f_bEL.delete(fun); return fun.call(Target, detail); });
        };
        this.unbind = (...Args) => { // [Target,] Name, fun
            for(let l = Args.length, i = 0; i < l; i++) if(Array.isArray(Args[i])) return Args[i].forEach(A => this.unbind(...Args.map((Arg, j) => j === i ? A : Arg)));
            if(typeof Target !== 'object' || !NameRE.test(Name) || typeof fun !== 'function') return;
            const f_bEL = T_N_f_bEL.get(Target)?.get(Name);
            if(f_bEL?.has(fun)) f_bEL.delete(fun);
        };
        this.dispatch = (...Args) => { // [Target,] Name, detail
            if(                               Array.isArray(Args[0])) return Promise.allSettled(Args[0].map(A => this.dispatch(...Args.map((Arg, i) => i === 0 ? A : Arg))));
            if(typeof Args[0] === 'object' && Array.isArray(Args[1])) return Promise.allSettled(Args[1].map(A => this.dispatch(...Args.map((Arg, i) => i === 1 ? A : Arg))));
            const [Target, Name, detail] = typeof Args[0] === 'string' ? [document, ...Args] : Args;
            if(typeof Target !== 'object' || !NameRE.test(Name)) return Promise.reject({ Target, Name, detail });
            const f_bEL = T_N_f_bEL.get(Target)?.get(Name);
            const Promised = f_bEL?.size ? Promise.allSettled([...f_bEL.values()].map(bEL => bEL(detail))) : Promise.resolve();
            Target.dispatchEvent(new CustomEvent(Name, { detail }));
            return Promised;
        };
    };
    CPO_000 = { capture: false, passive: false, once: false };
    CPO_001 = { capture: false, passive: false, once:  true };
    CPO_010 = { capture: false, passive:  true, once: false };
    CPO_011 = { capture: false, passive:  true, once:  true };
    CPO_100 = { capture:  true, passive: false, once: false };
    CPO_101 = { capture:  true, passive: false, once:  true };
    CPO_110 = { capture:  true, passive:  true, once: false };
    CPO_111 = { capture:  true, passive:  true, once:  true };
    stopPropagation = (Eve) => Eve.stopPropagation();
    preventDefault  = (Eve) => Eve.preventDefault();
};
