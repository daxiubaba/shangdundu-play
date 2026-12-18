
(() => {
const parkSite=globalThis.PlazaSite;

const meshopt=(()=>{// This file is part of meshoptimizer library and is distributed under the terms of MIT License.
// Copyright (C) 2016-2022, by Arseny Kapoulkine (arseny.kapoulkine@gmail.com)
var MeshoptDecoder = (function() {
	"use strict";

	// Built with clang version 14.0.4
	// Built from meshoptimizer 0.18
	var wasm_base = "b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuikqbeeedddillviebeoweuec:q;iekr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbol79IV9Rbrq:P8Yqdbk;3sezu8Jjjjjbcj;eb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Radz1jjjbhwcj;abad9UhoaicefhldnadTmbaoc;WFbGgocjdaocjd6EhDcbhqinaqae9pmeaDaeaq9RaqaDfae6Egkcsfgocl4cifcd4hxdndndndnaoc9WGgmTmbcbhPcehsawcjdfhzalhHinaraH9Rax6midnaraHaxfgl9RcK6mbczhoinawcj;cbfaogifgoc9WfhOdndndndndnaHaic9WfgAco4fRbbaAci4coG4ciGPlbedibkaO9cb83ibaOcwf9cb83ibxikaOalRblalRbbgAco4gCaCciSgCE86bbaocGfalclfaCfgORbbaAcl4ciGgCaCciSgCE86bbaocVfaOaCfgORbbaAcd4ciGgCaCciSgCE86bbaoc7faOaCfgORbbaAciGgAaAciSgAE86bbaoctfaOaAfgARbbalRbegOco4gCaCciSgCE86bbaoc91faAaCfgARbbaOcl4ciGgCaCciSgCE86bbaoc4faAaCfgARbbaOcd4ciGgCaCciSgCE86bbaoc93faAaCfgARbbaOciGgOaOciSgOE86bbaoc94faAaOfgARbbalRbdgOco4gCaCciSgCE86bbaoc95faAaCfgARbbaOcl4ciGgCaCciSgCE86bbaoc96faAaCfgARbbaOcd4ciGgCaCciSgCE86bbaoc97faAaCfgARbbaOciGgOaOciSgOE86bbaoc98faAaOfgORbbalRbiglco4gAaAciSgAE86bbaoc99faOaAfgORbbalcl4ciGgAaAciSgAE86bbaoc9:faOaAfgORbbalcd4ciGgAaAciSgAE86bbaocufaOaAfgoRbbalciGglalciSglE86bbaoalfhlxdkaOalRbwalRbbgAcl4gCaCcsSgCE86bbaocGfalcwfaCfgORbbaAcsGgAaAcsSgAE86bbaocVfaOaAfgORbbalRbegAcl4gCaCcsSgCE86bbaoc7faOaCfgORbbaAcsGgAaAcsSgAE86bbaoctfaOaAfgORbbalRbdgAcl4gCaCcsSgCE86bbaoc91faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc4faOaAfgORbbalRbigAcl4gCaCcsSgCE86bbaoc93faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc94faOaAfgORbbalRblgAcl4gCaCcsSgCE86bbaoc95faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc96faOaAfgORbbalRbvgAcl4gCaCcsSgCE86bbaoc97faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc98faOaAfgORbbalRbogAcl4gCaCcsSgCE86bbaoc99faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc9:faOaAfgORbbalRbrglcl4gAaAcsSgAE86bbaocufaOaAfgoRbbalcsGglalcsSglE86bbaoalfhlxekaOal8Pbb83bbaOcwfalcwf8Pbb83bbalczfhlkdnaiam9pmbaiczfhoaral9RcL0mekkaiam6mialTmidnakTmbawaPfRbbhOcbhoazhiinaiawcj;cbfaofRbbgAce4cbaAceG9R7aOfgO86bbaiadfhiaocefgoak9hmbkkazcefhzaPcefgPad6hsalhHaPad9hmexvkkcbhlasceGmdxikalaxad2fhCdnakTmbcbhHcehsawcjdfhminaral9Rax6mialTmdalaxfhlawaHfRbbhOcbhoamhiinaiawcj;cbfaofRbbgAce4cbaAceG9R7aOfgO86bbaiadfhiaocefgoak9hmbkamcefhmaHcefgHad6hsaHad9hmbkaChlxikcbhocehsinaral9Rax6mdalTmealaxfhlaocefgoad6hsadao9hmbkaChlxdkcbhlasceGTmekc9:hoxikabaqad2fawcjdfakad2z1jjjb8Aawawcjdfakcufad2fadz1jjjb8Aakaqfhqalmbkc9:hoxekcbc99aral9Radcaadca0ESEhokavcj;ebf8Kjjjjbaok;yzeHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecjez:jjjjb8AavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhodnaeTmbcmcsaDceSEhkcbhxcbhmcbhDcbhicbhlindnaoaq9nmbc9:hoxikdndnawRbbgrc;Ve0mbavc;abfalarcl4cu7fcsGcitfgPydlhsaPydbhzdnarcsGgPak9pmbavaiarcu7fcsGcdtfydbaxaPEhraPThPdndnadcd9hmbabaDcetfgHaz87ebaHcdfas87ebaHclfar87ebxekabaDcdtfgHazBdbaHclfasBdbaHcwfarBdbkaxaPfhxavc;abfalcitfgHarBdbaHasBdlavaicdtfarBdbavc;abfalcefcsGglcitfgHazBdbaHarBdlaiaPfhialcefhlxdkdndnaPcsSmbamaPfaPc987fcefhmxekaocefhrao8SbbgPcFeGhHdndnaPcu9mmbarhoxekaocvfhoaHcFbGhHcrhPdninar8SbbgOcFbGaPtaHVhHaOcu9kmearcefhraPcrfgPc8J9hmbxdkkarcefhokaHce4cbaHceG9R7amfhmkdndnadcd9hmbabaDcetfgraz87ebarcdfas87ebarclfam87ebxekabaDcdtfgrazBdbarclfasBdbarcwfamBdbkavc;abfalcitfgramBdbarasBdlavaicdtfamBdbavc;abfalcefcsGglcitfgrazBdbaramBdlaicefhialcefhlxekdnarcpe0mbaxcefgOavaiaqarcsGfRbbgPcl49RcsGcdtfydbaPcz6gHEhravaiaP9RcsGcdtfydbaOaHfgsaPcsGgOEhPaOThOdndnadcd9hmbabaDcetfgzax87ebazcdfar87ebazclfaP87ebxekabaDcdtfgzaxBdbazclfarBdbazcwfaPBdbkavaicdtfaxBdbavc;abfalcitfgzarBdbazaxBdlavaicefgicsGcdtfarBdbavc;abfalcefcsGcitfgzaPBdbazarBdlavaiaHfcsGgicdtfaPBdbavc;abfalcdfcsGglcitfgraxBdbaraPBdlalcefhlaiaOfhiasaOfhxxekaxcbaoRbbgzEgAarc;:eSgrfhsazcsGhCazcl4hXdndnazcs0mbascefhOxekashOavaiaX9RcsGcdtfydbhskdndnaCmbaOcefhxxekaOhxavaiaz9RcsGcdtfydbhOkdndnarTmbaocefhrxekaocdfhrao8SbegHcFeGhPdnaHcu9kmbaocofhAaPcFbGhPcrhodninar8SbbgHcFbGaotaPVhPaHcu9kmearcefhraocrfgoc8J9hmbkaAhrxekarcefhrkaPce4cbaPceG9R7amfgmhAkdndnaXcsSmbarhPxekarcefhPar8SbbgocFeGhHdnaocu9kmbarcvfhsaHcFbGhHcrhodninaP8SbbgrcFbGaotaHVhHarcu9kmeaPcefhPaocrfgoc8J9hmbkashPxekaPcefhPkaHce4cbaHceG9R7amfgmhskdndnaCcsSmbaPhoxekaPcefhoaP8SbbgrcFeGhHdnarcu9kmbaPcvfhOaHcFbGhHcrhrdninao8SbbgPcFbGartaHVhHaPcu9kmeaocefhoarcrfgrc8J9hmbkaOhoxekaocefhokaHce4cbaHceG9R7amfgmhOkdndnadcd9hmbabaDcetfgraA87ebarcdfas87ebarclfaO87ebxekabaDcdtfgraABdbarclfasBdbarcwfaOBdbkavc;abfalcitfgrasBdbaraABdlavaicdtfaABdbavc;abfalcefcsGcitfgraOBdbarasBdlavaicefgicsGcdtfasBdbavc;abfalcdfcsGcitfgraABdbaraOBdlavaiazcz6aXcsSVfgicsGcdtfaOBdbaiaCTaCcsSVfhialcifhlkawcefhwalcsGhlaicsGhiaDcifgDae6mbkkcbc99aoaqSEhokavc;aef8Kjjjjbaok:llevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaicd4cbaice4ceG9R7avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaicd4cbaice4ceG9R7avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk;siliui99iue99dnaeTmbcbhiabhlindndnJ;Zl81Zalcof8UebgvciV:Y:vgoal8Ueb:YNgrJb;:FSNJbbbZJbbb:;arJbbbb9GEMgw:lJbbb9p9DTmbaw:OhDxekcjjjj94hDkalclf8Uebhqalcdf8UebhkabavcefciGaiVcetfaD87ebdndnaoak:YNgwJb;:FSNJbbbZJbbb:;awJbbbb9GEMgx:lJbbb9p9DTmbax:Ohkxekcjjjj94hkkabavcdfciGaiVcetfak87ebdndnaoaq:YNgoJb;:FSNJbbbZJbbb:;aoJbbbb9GEMgx:lJbbb9p9DTmbax:Ohqxekcjjjj94hqkabavcufciGaiVcetfaq87ebdndnJbbjZararN:tawawN:taoaoN:tgrJbbbbarJbbbb9GE:rJb;:FSNJbbbZMgr:lJbbb9p9DTmbar:Ohqxekcjjjj94hqkabavciGaiVcetfaq87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2geTmbinababydbgdcwtcw91:Yadce91cjjj;8ifcjjj98G::NUdbabclfhbaecufgembkkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaiczfhiaeczfheadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkkkebcjwklz9Kbb";
	var wasm_simd = "b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuikqbbebeedddilve9Weeeviebeoweuec:q;Aekr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbwl79IV9RbDq;t9tqlbzik9:evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaec:q:yjjbfai86bbaecitc:q1jjbfab8Piw83ibaecefgecjd9hmbkk;h8JlHud97euo978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Rad;8qbbcj;abad9UhoaicefhldnadTmbaoc;WFbGgocjdaocjd6EhwcbhDinaDae9pmeawaeaD9RaDawfae6Egqcsfgoc9WGgkci2hxakcethmaocl4cifcd4hPabaDad2fhscbhzdnincehHalhOcbhAdninaraO9RaP6miavcj;cbfaAak2fhCaOaPfhlcbhidnakc;ab6mbaral9Rc;Gb6mbcbhoinaCaofhidndndndndnaOaoco4fRbbgXciGPlbedibkaipxbbbbbbbbbbbbbbbbpklbxikaialpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbalclfaYpQbfaKc:q:yjjbfRbbfhlxdkaialpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbalcwfaYpQbfaKc:q:yjjbfRbbfhlxekaialpbbbpklbalczfhlkdndndndndnaXcd4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklzxikaialpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzalclfaYpQbfaKc:q:yjjbfRbbfhlxdkaialpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzalcwfaYpQbfaKc:q:yjjbfRbbfhlxekaialpbbbpklzalczfhlkdndndndndnaXcl4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklaxikaialpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaalclfaYpQbfaKc:q:yjjbfRbbfhlxdkaialpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaalcwfaYpQbfaKc:q:yjjbfRbbfhlxekaialpbbbpklaalczfhlkdndndndndnaXco4Plbedibkaipxbbbbbbbbbbbbbbbbpkl8WxikaialpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WalclfaYpQbfaXc:q:yjjbfRbbfhlxdkaialpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WalcwfaYpQbfaXc:q:yjjbfRbbfhlxekaialpbbbpkl8Walczfhlkaoc;abfhiaocjefak0meaihoaral9Rc;Fb0mbkkdndnaiak9pmbaici4hoinaral9RcK6mdaCaifhXdndndndndnaOaico4fRbbaocoG4ciGPlbedibkaXpxbbbbbbbbbbbbbbbbpklbxikaXalpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbalclfaYpQbfaKc:q:yjjbfRbbfhlxdkaXalpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbalcwfaYpQbfaKc:q:yjjbfRbbfhlxekaXalpbbbpklbalczfhlkaocdfhoaiczfgiak6mbkkalTmbaAci6hHalhOaAcefgohAaoclSmdxekkcbhlaHceGmdkdnakTmbavcjdfazfhiavazfpbdbhYcbhXinaiavcj;cbfaXfgopblbgLcep9TaLpxeeeeeeeeeeeeeeeegQp9op9Hp9rgLaoakfpblbg8Acep9Ta8AaQp9op9Hp9rg8ApmbzeHdOiAlCvXoQrLgEaoamfpblbg3cep9Ta3aQp9op9Hp9rg3aoaxfpblbg5cep9Ta5aQp9op9Hp9rg5pmbzeHdOiAlCvXoQrLg8EpmbezHdiOAlvCXorQLgQaQpmbedibedibedibediaYp9UgYp9AdbbaiadfgoaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaoadfgoaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaoadfgoaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaoadfgoaYaEa8EpmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaoadfgoaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaoadfgoaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaoadfgoaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaoadfgoaYaLa8ApmwKDYq8AkEx3m5P8Es8FgLa3a5pmwKDYq8AkEx3m5P8Es8Fg8ApmbezHdiOAlvCXorQLgQaQpmbedibedibedibedip9UgYp9AdbbaoadfgoaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaoadfgoaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaoadfgoaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaoadfgoaYaLa8ApmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaoadfgoaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaoadfgoaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaoadfgoaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaoadfhiaXczfgXak6mbkkazclfgzad6mbkasavcjdfaqad2;8qbbavavcjdfaqcufad2fad;8qbbaqaDfhDc9:hoalmexikkc9:hoxekcbc99aral9Radcaadca0ESEhokavcj;kbf8Kjjjjbaokwbz:bjjjbk;uzeHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecje;8kbavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhodnaeTmbcmcsaDceSEhkcbhxcbhmcbhDcbhicbhlindnaoaq9nmbc9:hoxikdndnawRbbgrc;Ve0mbavc;abfalarcl4cu7fcsGcitfgPydlhsaPydbhzdnarcsGgPak9pmbavaiarcu7fcsGcdtfydbaxaPEhraPThPdndnadcd9hmbabaDcetfgHaz87ebaHcdfas87ebaHclfar87ebxekabaDcdtfgHazBdbaHclfasBdbaHcwfarBdbkaxaPfhxavc;abfalcitfgHarBdbaHasBdlavaicdtfarBdbavc;abfalcefcsGglcitfgHazBdbaHarBdlaiaPfhialcefhlxdkdndnaPcsSmbamaPfaPc987fcefhmxekaocefhrao8SbbgPcFeGhHdndnaPcu9mmbarhoxekaocvfhoaHcFbGhHcrhPdninar8SbbgOcFbGaPtaHVhHaOcu9kmearcefhraPcrfgPc8J9hmbxdkkarcefhokaHce4cbaHceG9R7amfhmkdndnadcd9hmbabaDcetfgraz87ebarcdfas87ebarclfam87ebxekabaDcdtfgrazBdbarclfasBdbarcwfamBdbkavc;abfalcitfgramBdbarasBdlavaicdtfamBdbavc;abfalcefcsGglcitfgrazBdbaramBdlaicefhialcefhlxekdnarcpe0mbaxcefgOavaiaqarcsGfRbbgPcl49RcsGcdtfydbaPcz6gHEhravaiaP9RcsGcdtfydbaOaHfgsaPcsGgOEhPaOThOdndnadcd9hmbabaDcetfgzax87ebazcdfar87ebazclfaP87ebxekabaDcdtfgzaxBdbazclfarBdbazcwfaPBdbkavaicdtfaxBdbavc;abfalcitfgzarBdbazaxBdlavaicefgicsGcdtfarBdbavc;abfalcefcsGcitfgzaPBdbazarBdlavaiaHfcsGgicdtfaPBdbavc;abfalcdfcsGglcitfgraxBdbaraPBdlalcefhlaiaOfhiasaOfhxxekaxcbaoRbbgzEgAarc;:eSgrfhsazcsGhCazcl4hXdndnazcs0mbascefhOxekashOavaiaX9RcsGcdtfydbhskdndnaCmbaOcefhxxekaOhxavaiaz9RcsGcdtfydbhOkdndnarTmbaocefhrxekaocdfhrao8SbegHcFeGhPdnaHcu9kmbaocofhAaPcFbGhPcrhodninar8SbbgHcFbGaotaPVhPaHcu9kmearcefhraocrfgoc8J9hmbkaAhrxekarcefhrkaPce4cbaPceG9R7amfgmhAkdndnaXcsSmbarhPxekarcefhPar8SbbgocFeGhHdnaocu9kmbarcvfhsaHcFbGhHcrhodninaP8SbbgrcFbGaotaHVhHarcu9kmeaPcefhPaocrfgoc8J9hmbkashPxekaPcefhPkaHce4cbaHceG9R7amfgmhskdndnaCcsSmbaPhoxekaPcefhoaP8SbbgrcFeGhHdnarcu9kmbaPcvfhOaHcFbGhHcrhrdninao8SbbgPcFbGartaHVhHaPcu9kmeaocefhoarcrfgrc8J9hmbkaOhoxekaocefhokaHce4cbaHceG9R7amfgmhOkdndnadcd9hmbabaDcetfgraA87ebarcdfas87ebarclfaO87ebxekabaDcdtfgraABdbarclfasBdbarcwfaOBdbkavc;abfalcitfgrasBdbaraABdlavaicdtfaABdbavc;abfalcefcsGcitfgraOBdbarasBdlavaicefgicsGcdtfasBdbavc;abfalcdfcsGcitfgraABdbaraOBdlavaiazcz6aXcsSVfgicsGcdtfaOBdbaiaCTaCcsSVfhialcifhlkawcefhwalcsGhlaicsGhiaDcifgDae6mbkkcbc99aoaqSEhokavc;aef8Kjjjjbaok:llevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaicd4cbaice4ceG9R7avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaicd4cbaice4ceG9R7avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:EPliuo97eue978Jjjjjbca9Rhidndnadcl9hmbdnaec98GglTmbcbhvabhdinadadpbbbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDpxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbadczfhdavclfgval6mbkkalae9pmeaiaeciGgvcdtgdVcbczad9R;8kbaiabalcdtfglad;8qbbdnavTmbaiaipblbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDpxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpklbkalaiad;8qbbskdnaec98GgxTmbcbhvabhdinadczfglalpbbbgopxbbbbbbFFbbbbbbFFgkp9oadpbbbgDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eaDaopmbediwDqkzHOAKY8AEgoczp:Sep;6egrp;Geaoczp:Reczp:Sep;6egwp;Gep;Kep;Legopxb;:FSb;:FSb;:FSb;:FSawaopxbbbbbbbbbbbbbbbbp:2egqawpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegwawp;Meaoaop;Mearaqaramp9op9rp;Kegoaop;Mep;Kep;Kep;Jep;Negrp;Mepxbbn0bbn0bbn0bbn0gqp;Keczp:Reawarp;Meaqp;KepxFFbbFFbbFFbbFFbbp9op9qgwaoarp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogopmwDKYqk8AExm35Ps8E8Fp9qpkbbadaDakp9oawaopmbezHdiOAlvCXorQLp9qpkbbadcafhdavclfgvax6mbkkaxae9pmbaiaeciGgvcitgdfcbcaad9R;8kbaiabaxcitfglad;8qbbdnavTmbaiaipblzgopxbbbbbbFFbbbbbbFFgkp9oaipblbgDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eaDaopmbediwDqkzHOAKY8AEgoczp:Sep;6egrp;Geaoczp:Reczp:Sep;6egwp;Gep;Kep;Legopxb;:FSb;:FSb;:FSb;:FSawaopxbbbbbbbbbbbbbbbbp:2egqawpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegwawp;Meaoaop;Mearaqaramp9op9rp;Kegoaop;Mep;Kep;Kep;Jep;Negrp;Mepxbbn0bbn0bbn0bbn0gqp;Keczp:Reawarp;Meaqp;KepxFFbbFFbbFFbbFFbbp9op9qgwaoarp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogopmwDKYqk8AExm35Ps8E8Fp9qpklzaiaDakp9oawaopmbezHdiOAlvCXorQLp9qpklbkalaiad;8qbbkk;4wllue97euv978Jjjjjbc8W9Rhidnaec98GglTmbcbhvabhoinaiaopbbbgraoczfgwpbbbgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklbaopxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaqakp;Mearp;Keczp:ReaDakp;Mearp;Keamp9op9qgkpmbezHdiOAlvCXorQLgrp5baipblbpEb:T:j83ibaocwfarp5eaipblbpEe:T:j83ibawaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblbpEd:T:j83ibaocKfakp5eaipblbpEi:T:j83ibaocafhoavclfgval6mbkkdnalae9pmbaiaeciGgvcitgofcbcaao9R;8kbaiabalcitfgwao;8qbbdnavTmbaiaipblbgraipblzgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklaaipxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaqakp;Mearp;Keczp:ReaDakp;Mearp;Keamp9op9qgkpmbezHdiOAlvCXorQLgrp5baipblapEb:T:j83ibaiarp5eaipblapEe:T:j83iwaiaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblapEd:T:j83izaiakp5eaipblapEi:T:j83iKkawaiao;8qbbkk:Pddiue978Jjjjjbc;ab9Rhidnadcd4ae2glc98GgvTmbcbhdabheinaeaepbbbgocwp:Recwp:Sep;6eaocep:SepxbbjZbbjZbbjZbbjZp:UepxbbjFbbjFbbjFbbjFp9op;Mepkbbaeczfheadclfgdav6mbkkdnaval9pmbaialciGgdcdtgeVcbc;abae9R;8kbaiabavcdtfgvae;8qbbdnadTmbaiaipblbgocwp:Recwp:Sep;6eaocep:SepxbbjZbbjZbbjZbbjZp:UepxbbjFbbjFbbjFbbjFp9op;Mepklbkavaiae;8qbbkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkkebcjwklz9Tbb";

	var detector = new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]);
	var wasmpack = new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);

	if (typeof WebAssembly !== 'object') {
		return {
			supported: false,
		};
	}

	var wasm = WebAssembly.validate(detector) ? wasm_simd : wasm_base;

	var instance;

	var ready =
		WebAssembly.instantiate(unpack(wasm), {})
		.then(function(result) {
			instance = result.instance;
			instance.exports.__wasm_call_ctors();
		});

	function unpack(data) {
		var result = new Uint8Array(data.length);
		for (var i = 0; i < data.length; ++i) {
			var ch = data.charCodeAt(i);
			result[i] = ch > 96 ? ch - 97 : ch > 64 ? ch - 39 : ch + 4;
		}
		var write = 0;
		for (var i = 0; i < data.length; ++i) {
			result[write++] = (result[i] < 60) ? wasmpack[result[i]] : (result[i] - 60) * 64 + result[++i];
		}
		return result.buffer.slice(0, write);
	}

	function decode(fun, target, count, size, source, filter) {
		var sbrk = instance.exports.sbrk;
		var count4 = (count + 3) & ~3;
		var tp = sbrk(count4 * size);
		var sp = sbrk(source.length);
		var heap = new Uint8Array(instance.exports.memory.buffer);
		heap.set(source, sp);
		var res = fun(tp, count, size, sp, source.length);
		if (res == 0 && filter) {
			filter(tp, count4, size);
		}
		target.set(heap.subarray(tp, tp + count * size));
		sbrk(tp - sbrk(0));
		if (res != 0) {
			throw new Error("Malformed buffer data: " + res);
		}
	}

	var filters = {
		NONE: "",
		OCTAHEDRAL: "meshopt_decodeFilterOct",
		QUATERNION: "meshopt_decodeFilterQuat",
		EXPONENTIAL: "meshopt_decodeFilterExp",
	};

	var decoders = {
		ATTRIBUTES: "meshopt_decodeVertexBuffer",
		TRIANGLES: "meshopt_decodeIndexBuffer",
		INDICES: "meshopt_decodeIndexSequence",
	};

	var workers = [];
	var requestId = 0;

	function createWorker(url) {
		var worker = {
			object: new Worker(url),
			pending: 0,
			requests: {}
		};

		worker.object.onmessage = function(event) {
			var data = event.data;

			worker.pending -= data.count;
			worker.requests[data.id][data.action](data.value);

			delete worker.requests[data.id];
		};

		return worker;
	}

	function initWorkers(count) {
		var source =
			"var instance; var ready = WebAssembly.instantiate(new Uint8Array([" + new Uint8Array(unpack(wasm)) + "]), {})" +
			".then(function(result) { instance = result.instance; instance.exports.__wasm_call_ctors(); });" +
			"self.onmessage = workerProcess;" +
			decode.toString() + workerProcess.toString();

		var blob = new Blob([source], {type: 'text/javascript'});
		var url = URL.createObjectURL(blob);

		for (var i = 0; i < count; ++i) {
			workers[i] = createWorker(url);
		}

		URL.revokeObjectURL(url);
	}

	function decodeWorker(count, size, source, mode, filter) {
		var worker = workers[0];

		for (var i = 1; i < workers.length; ++i) {
			if (workers[i].pending < worker.pending) {
				worker = workers[i];
			}
		}

		return new Promise(function (resolve, reject) {
			var data = new Uint8Array(source);
			var id = requestId++;

			worker.pending += count;
			worker.requests[id] = { resolve: resolve, reject: reject };
			worker.object.postMessage({ id: id, count: count, size: size, source: data, mode: mode, filter: filter }, [ data.buffer ]);
		});
	}

	function workerProcess(event) {
		ready.then(function() {
			var data = event.data;
			try {
				var target = new Uint8Array(data.count * data.size);
				decode(instance.exports[data.mode], target, data.count, data.size, data.source, instance.exports[data.filter]);
				self.postMessage({ id: data.id, count: data.count, action: "resolve", value: target }, [ target.buffer ]);
			} catch (error) {
				self.postMessage({ id: data.id, count: data.count, action: "reject", value: error });
			}
		});
	}

	return {
		ready: ready,
		supported: true,
		useWorkers: function(count) {
			initWorkers(count);
		},
		decodeVertexBuffer: function(target, count, size, source, filter) {
			decode(instance.exports.meshopt_decodeVertexBuffer, target, count, size, source, instance.exports[filters[filter]]);
		},
		decodeIndexBuffer: function(target, count, size, source) {
			decode(instance.exports.meshopt_decodeIndexBuffer, target, count, size, source);
		},
		decodeIndexSequence: function(target, count, size, source) {
			decode(instance.exports.meshopt_decodeIndexSequence, target, count, size, source);
		},
		decodeGltfBuffer: function(target, count, size, source, mode, filter) {
			decode(instance.exports[decoders[mode]], target, count, size, source, instance.exports[filters[filter]]);
		},
		decodeGltfBufferAsync: function(count, size, source, mode, filter) {
			if (workers.length > 0) {
				return decodeWorker(count, size, source, decoders[mode], filters[filter]);
			}

			return ready.then(function() {
				var target = new Uint8Array(count * size);
				decode(instance.exports[decoders[mode]], target, count, size, source, instance.exports[filters[filter]]);
				return target;
			});
		}
	};
})();

return MeshoptDecoder;

})();
const cloneSkeleton=(()=>{const {
	AnimationClip,
	AnimationMixer,
	Matrix4,
	Quaternion,
	QuaternionKeyframeTrack,
	SkeletonHelper,
	Vector3,
	VectorKeyframeTrack
}=THREE;


function retarget( target, source, options = {} ) {

	const pos = new Vector3(),
		quat = new Quaternion(),
		scale = new Vector3(),
		bindBoneMatrix = new Matrix4(),
		relativeMatrix = new Matrix4(),
		globalMatrix = new Matrix4();

	options.preserveMatrix = options.preserveMatrix !== undefined ? options.preserveMatrix : true;
	options.preservePosition = options.preservePosition !== undefined ? options.preservePosition : true;
	options.preserveHipPosition = options.preserveHipPosition !== undefined ? options.preserveHipPosition : false;
	options.useTargetMatrix = options.useTargetMatrix !== undefined ? options.useTargetMatrix : false;
	options.hip = options.hip !== undefined ? options.hip : 'hip';
	options.names = options.names || {};

	const sourceBones = source.isObject3D ? source.skeleton.bones : getBones( source ),
		bones = target.isObject3D ? target.skeleton.bones : getBones( target );

	let bindBones,
		bone, name, boneTo,
		bonesPosition;

	// reset bones

	if ( target.isObject3D ) {

		target.skeleton.pose();

	} else {

		options.useTargetMatrix = true;
		options.preserveMatrix = false;

	}

	if ( options.preservePosition ) {

		bonesPosition = [];

		for ( let i = 0; i < bones.length; i ++ ) {

			bonesPosition.push( bones[ i ].position.clone() );

		}

	}

	if ( options.preserveMatrix ) {

		// reset matrix

		target.updateMatrixWorld();

		target.matrixWorld.identity();

		// reset children matrix

		for ( let i = 0; i < target.children.length; ++ i ) {

			target.children[ i ].updateMatrixWorld( true );

		}

	}

	if ( options.offsets ) {

		bindBones = [];

		for ( let i = 0; i < bones.length; ++ i ) {

			bone = bones[ i ];
			name = options.names[ bone.name ] || bone.name;

			if ( options.offsets[ name ] ) {

				bone.matrix.multiply( options.offsets[ name ] );

				bone.matrix.decompose( bone.position, bone.quaternion, bone.scale );

				bone.updateMatrixWorld();

			}

			bindBones.push( bone.matrixWorld.clone() );

		}

	}

	for ( let i = 0; i < bones.length; ++ i ) {

		bone = bones[ i ];
		name = options.names[ bone.name ] || bone.name;

		boneTo = getBoneByName( name, sourceBones );

		globalMatrix.copy( bone.matrixWorld );

		if ( boneTo ) {

			boneTo.updateMatrixWorld();

			if ( options.useTargetMatrix ) {

				relativeMatrix.copy( boneTo.matrixWorld );

			} else {

				relativeMatrix.copy( target.matrixWorld ).invert();
				relativeMatrix.multiply( boneTo.matrixWorld );

			}

			// ignore scale to extract rotation

			scale.setFromMatrixScale( relativeMatrix );
			relativeMatrix.scale( scale.set( 1 / scale.x, 1 / scale.y, 1 / scale.z ) );

			// apply to global matrix

			globalMatrix.makeRotationFromQuaternion( quat.setFromRotationMatrix( relativeMatrix ) );

			if ( target.isObject3D ) {

				const boneIndex = bones.indexOf( bone ),
					wBindMatrix = bindBones ? bindBones[ boneIndex ] : bindBoneMatrix.copy( target.skeleton.boneInverses[ boneIndex ] ).invert();

				globalMatrix.multiply( wBindMatrix );

			}

			globalMatrix.copyPosition( relativeMatrix );

		}

		if ( bone.parent && bone.parent.isBone ) {

			bone.matrix.copy( bone.parent.matrixWorld ).invert();
			bone.matrix.multiply( globalMatrix );

		} else {

			bone.matrix.copy( globalMatrix );

		}

		if ( options.preserveHipPosition && name === options.hip ) {

			bone.matrix.setPosition( pos.set( 0, bone.position.y, 0 ) );

		}

		bone.matrix.decompose( bone.position, bone.quaternion, bone.scale );

		bone.updateMatrixWorld();

	}

	if ( options.preservePosition ) {

		for ( let i = 0; i < bones.length; ++ i ) {

			bone = bones[ i ];
			name = options.names[ bone.name ] || bone.name;

			if ( name !== options.hip ) {

				bone.position.copy( bonesPosition[ i ] );

			}

		}

	}

	if ( options.preserveMatrix ) {

		// restore matrix

		target.updateMatrixWorld( true );

	}

}

function retargetClip( target, source, clip, options = {} ) {

	options.useFirstFramePosition = options.useFirstFramePosition !== undefined ? options.useFirstFramePosition : false;
	options.fps = options.fps !== undefined ? options.fps : 30;
	options.names = options.names || [];

	if ( ! source.isObject3D ) {

		source = getHelperFromSkeleton( source );

	}

	const numFrames = Math.round( clip.duration * ( options.fps / 1000 ) * 1000 ),
		delta = 1 / options.fps,
		convertedTracks = [],
		mixer = new AnimationMixer( source ),
		bones = getBones( target.skeleton ),
		boneDatas = [];
	let positionOffset,
		bone, boneTo, boneData,
		name;

	mixer.clipAction( clip ).play();
	mixer.update( 0 );

	source.updateMatrixWorld();

	for ( let i = 0; i < numFrames; ++ i ) {

		const time = i * delta;

		retarget( target, source, options );

		for ( let j = 0; j < bones.length; ++ j ) {

			name = options.names[ bones[ j ].name ] || bones[ j ].name;

			boneTo = getBoneByName( name, source.skeleton );

			if ( boneTo ) {

				bone = bones[ j ];
				boneData = boneDatas[ j ] = boneDatas[ j ] || { bone: bone };

				if ( options.hip === name ) {

					if ( ! boneData.pos ) {

						boneData.pos = {
							times: new Float32Array( numFrames ),
							values: new Float32Array( numFrames * 3 )
						};

					}

					if ( options.useFirstFramePosition ) {

						if ( i === 0 ) {

							positionOffset = bone.position.clone();

						}

						bone.position.sub( positionOffset );

					}

					boneData.pos.times[ i ] = time;

					bone.position.toArray( boneData.pos.values, i * 3 );

				}

				if ( ! boneData.quat ) {

					boneData.quat = {
						times: new Float32Array( numFrames ),
						values: new Float32Array( numFrames * 4 )
					};

				}

				boneData.quat.times[ i ] = time;

				bone.quaternion.toArray( boneData.quat.values, i * 4 );

			}

		}

		mixer.update( delta );

		source.updateMatrixWorld();

	}

	for ( let i = 0; i < boneDatas.length; ++ i ) {

		boneData = boneDatas[ i ];

		if ( boneData ) {

			if ( boneData.pos ) {

				convertedTracks.push( new VectorKeyframeTrack(
					'.bones[' + boneData.bone.name + '].position',
					boneData.pos.times,
					boneData.pos.values
				) );

			}

			convertedTracks.push( new QuaternionKeyframeTrack(
				'.bones[' + boneData.bone.name + '].quaternion',
				boneData.quat.times,
				boneData.quat.values
			) );

		}

	}

	mixer.uncacheAction( clip );

	return new AnimationClip( clip.name, - 1, convertedTracks );

}

function clone( source ) {

	const sourceLookup = new Map();
	const cloneLookup = new Map();

	const clone = source.clone();

	parallelTraverse( source, clone, function ( sourceNode, clonedNode ) {

		sourceLookup.set( clonedNode, sourceNode );
		cloneLookup.set( sourceNode, clonedNode );

	} );

	clone.traverse( function ( node ) {

		if ( ! node.isSkinnedMesh ) return;

		const clonedMesh = node;
		const sourceMesh = sourceLookup.get( node );
		const sourceBones = sourceMesh.skeleton.bones;

		clonedMesh.skeleton = sourceMesh.skeleton.clone();
		clonedMesh.bindMatrix.copy( sourceMesh.bindMatrix );

		clonedMesh.skeleton.bones = sourceBones.map( function ( bone ) {

			return cloneLookup.get( bone );

		} );

		clonedMesh.bind( clonedMesh.skeleton, clonedMesh.bindMatrix );

	} );

	return clone;

}

// internal helper

function getBoneByName( name, skeleton ) {

	for ( let i = 0, bones = getBones( skeleton ); i < bones.length; i ++ ) {

		if ( name === bones[ i ].name )

			return bones[ i ];

	}

}

function getBones( skeleton ) {

	return Array.isArray( skeleton ) ? skeleton : skeleton.bones;

}


function getHelperFromSkeleton( skeleton ) {

	const source = new SkeletonHelper( skeleton.bones[ 0 ] );
	source.skeleton = skeleton;

	return source;

}

function parallelTraverse( a, b, callback ) {

	callback( a, b );

	for ( let i = 0; i < a.children.length; i ++ ) {

		parallelTraverse( a.children[ i ], b.children[ i ], callback );

	}

}


return clone;})();
const modelData={"dog":{"file":"Male_Adult_02.glb","rig":"male","triangles":7312,"sha256":"df0cd7760ff955a75b6ae2c718af75bc9af799fdcb0d1a44f9a2c0397b5d0e11","url":"actor-dog.glb"},"walker":{"file":"Male_Adult_08.glb","rig":"male","triangles":7364,"sha256":"fce8419d0c6c6b80c6234e4a25bd8a40f347418f18543a720837757634663cd6","url":"actor-walker.glb"},"hiker":{"file":"Female_Adult_05.glb","rig":"female","triangles":8288,"sha256":"f9a9cedb89280f68d969a0c76b518b38e9cbac706945a4af503afd0e23ad0b8a","url":"actor-hiker.glb"},"cyclist":{"file":"Female_Adult_02.glb","rig":"female","triangles":8940,"sha256":"684bd14f21bb0cb2985cea614445419716970c330b4359bbc77575d807574149","url":"actor-cyclist.glb"},"sport":{"file":"Male_Adult_16.glb","rig":"male","triangles":7064,"sha256":"ffd77aa98df2c180abc514b92e8776eacf72030cf335596f116c03d20dcce8db","url":"actor-sport.glb"},"visitor":{"file":"Female_Adult_14.glb","rig":"female","triangles":8724,"sha256":"0d8f9a216234aaf8a8590967da1f1f7e471e10414102e61b8aa78157884c0500","url":"actor-visitor.glb"},"female":{"file":"rocketbox-anims-female.glb","url":"actor-female.glb"},"male":{"file":"rocketbox-anims-male.glb","url":"actor-male.glb"}};

/* x/z 均为场景米，朝向弧度。沿河角色走人行道，店前角色留开店门。 */
const peoplePlan = [
  {model:'dog', path:[[-90.01,24.5],[-90.02,34.5],[-90.04,40.4],[-90.05,55.9]], start:11.2, speed:.84, phase:.29, scale:1.02},
  {model:'walker', path:[[-88.20,40.3],[-88.21,34.0],[-88.33,28.2],[-88.26,20.2]], start:4.8, speed:1.08, phase:.42, scale:1.01},
  {model:'hiker', path:[[-88.96,39.1],[-88.97,34.7],[-88.94,28.5],[-88.93,20.9]], start:4.0, speed:1.08, phase:.09, scale:.99},
  {model:'sport', path:[[-89.74,22.1],[-89.76,17.1],[-89.69,12.8],[-89.55,6.6]], start:1.3, speed:1.25, phase:.71, scale:.98},
  {model:'visitor', path:[[-94,99.78],[-108,99.89],[-136,99.83],[-161,99.89]], start:3.2,speed:1.06,phase:.18,scale:.972},
  {model:'sport', path:[[-157,104.22],[-131,104.4],[-102,104.27],[-94,104.1]], start:36.8,speed:.93,phase:.63,scale:1.014},
  {model:'walker', path:[[-30.1,-3.4],[-29.24,-2.4],[-29.5,2.1],[-30.1,3.2]],start:3.14,speed:.86,phase:.14,scale:.96},
  {model:'cyclist', stand:[6.21,11.9], yaw:1.26, phase:.23, scale:1.01, gesture:1.15,circle:[6.97,12.04]},
  {model:'dog', stand:[7.72,12.18], yaw:-1.74, phase:.62, scale:.97, gesture:5.8,circle:[6.97,12.04]},
  {model:'hiker', path:[[-26.7,2.65],[-22.2,1.76],[-17.4,2.3],[-13.6,3.4]],start:2.1,speed:1.07,phase:.81,scale:1.025},
  {model:'visitor', stand:[39.1,37.64], yaw:.35, phase:.47, scale:1.03, gesture:5},
  {model:'sport', path:[[47.4,36.32],[40.7,36.03],[35.0,36.24],[29.1,36.3],[25.8,36.29]], start:2.8, speed:.95, phase:.19, scale:1.01},
  {model:'hiker', stand:[43.42,-37.39], yaw:-2.98, phase:.39, scale:.95, gesture:9},
  {model:'visitor', path:[[29.0,-35.04],[36.7,-35.12],[43.8,-35.06],[51.16,-35.46]], start:5.35, speed:1.02, phase:.52, scale:1.03},
  {model:'cyclist',path:[[29.7,-56.8],[37.4,-57.22],[47.1,-57.24],[54.3,-57.13]],start:14.2,speed:.84,phase:.67,scale:1.015},
  {model:'dog',path:[[28.8,53.91],[21.45,53.85],[15.6,53.96],[9.6,53.9]],start:11.7,speed:.91,phase:.34,scale:.97}
];
function buildPeople({T,scene,groundHeight,collision,asset}){
  const actors=[];scene.userData.cover=[];
  const crowd=new T.Group();
  crowd.name='riverside-pedestrians';
  scene.add(crowd);const kit=propsKit(T,scene,crowd);
  const point=new T.Vector3(), future=new T.Vector3(), foot=new T.Vector3();

  let prior=null, elapsed=0;
  function clear(x,z){
    if(!Number.isFinite(groundHeight(x,z)))return false;
    const shoulder=.12;
    return !collision(x,z)&&!collision(x-shoulder,z)&&!collision(x+shoulder,z)&&
      !collision(x,z-shoulder)&&!collision(x,z+shoulder);
  }
  function nearest(p){
    for(const [dx,dz] of [[0,0],[-.21,0],[.21,0],[0,-.28],[0,.28],[-.42,0],[.42,0],[0,-.68],[0,.68],[-.60,0],[.60,0]])
      if(clear(p[0]+dx,p[1]+dz))return [p[0]+dx,p[1]+dz];
    return null;
  }
  function route(points){
    const nodes=points.map(nearest).filter(Boolean).map(([x,z])=>new T.Vector3(x,0,z));
    if(nodes.length<2)return null;
    function safe(curve){
      const length=curve.getLength(), count=Math.ceil(length/.16);
      return Number.isFinite(length)&&Array.from({length:count+1},(_,i)=>i/count).every(u=>{
        curve.getPointAt(u,point);
        return clear(point.x,point.z);
      });
    }
    const curved=new T.CatmullRomCurve3(nodes);
    curved.arcLengthDivisions=200;
    if(safe(curved))return curved;
    // If a changed planter obscures one end, keep the longest verified contiguous segment.
    let longest=null;
    for(let i=1;i<nodes.length;i++){
      const span=new T.LineCurve3(nodes[i-1],nodes[i]);
      if(safe(span)&&(!longest||span.getLength()>longest.getLength()))longest=span;
    }
    return longest;
  }
  function contactTexture(){
    const canvas=document.createElement('canvas');canvas.width=96;canvas.height=96;
    const ctx=canvas.getContext('2d'),g=ctx.createRadialGradient(48,48,2,48,48,48);
    g.addColorStop(0,'rgba(12,8,5,.89)');g.addColorStop(.36,'rgba(14,10,8,.55)');g.addColorStop(1,'rgba(22,18,15,0)');
    ctx.fillStyle=g;ctx.fillRect(0,0,96,96);
    return new T.CanvasTexture(canvas);
  }
  const map=contactTexture();
  const plane=new T.PlaneGeometry(1,1).rotateX(-Math.PI/2);
  const soft=new T.MeshBasicMaterial({map,transparent:true,depthWrite:false});
  const long=new T.MeshBasicMaterial({map,transparent:true,opacity:.52,depthWrite:false});
  const sun=scene.children.find(child=>child.isDirectionalLight);
  function shadow(kind){
    const mesh=new T.Mesh(plane,kind==='long'?long:soft);
    mesh.renderOrder=1;
    crowd.add(mesh);
    return mesh;
  }
  const downSun=new T.Vector3(1,0,1);
  function align(mesh,x,z,yaw){
    const grade=(groundHeight(x+.18,z)-groundHeight(x-.18,z))/.36;
    mesh.rotation.set(0,yaw,Math.atan(grade),'ZYX');
  }
  // Find the bottom outline on the actual skinned shoes once, in idle pose.
  // Recheck just those vertices near the viewer, avoiding per-frame full meshes.
  const sample=new T.Vector3(),ankle=new T.Vector3(),toe=new T.Vector3();
  function findSoles(a,floor){
    const shoes=['L','R'].map(side=>{
      const bone=a.source.getObjectByName('Bip01_'+side+'_Foot');
      const tip=a.source.getObjectByName('Bip01_'+side+'_Toe0');
      const patch=shadow('contact');
      patch.material=soft.clone();patch.material.color.setHex(0x32271e);
      patch.renderOrder=2;
      return {bone,tip,patch,origin:bone.getWorldPosition(new T.Vector3()),outline:new Map()};
    });
    for(const obj of a.skinNodes){
      for(let i=0;i<obj.geometry.attributes.position.count;i++){
        obj.getVertexPosition(i,sample).applyMatrix4(obj.matrixWorld);
        if(sample.y>floor+.064)continue;
        const shoe=sample.distanceToSquared(shoes[0].origin)<sample.distanceToSquared(shoes[1].origin)?shoes[0]:shoes[1];
        const cell=Math.round(sample.x*16)+':'+Math.round(sample.z*19);
        if(!shoe.outline.has(cell)||sample.y<shoe.outline.get(cell).low)shoe.outline.set(cell,{obj,i,low:sample.y});
      }
    }
    return shoes;
  }
  function fitSoles(a,range){
    if(range>=14){a.source.position.y=a.bodyFloor;return;}
    a.root.updateMatrixWorld(true);
    let offset=Infinity;
    for(const shoe of a.shoes){
      shoe.gap=Infinity;
      for(const {obj,i} of shoe.outline.values()){
        obj.getVertexPosition(i,sample).applyMatrix4(obj.matrixWorld);
        shoe.gap=Math.min(shoe.gap,sample.y-groundHeight(sample.x,sample.z));
      }
      offset=Math.min(offset,shoe.gap);
    }
    if(!Number.isFinite(offset))return;
    const correction=T.MathUtils.clamp(.002-offset,a.bodyFloor-.16-a.source.position.y,a.bodyFloor+.14-a.source.position.y);
    a.source.position.y+=correction;
    for(const shoe of a.shoes){
      shoe.gap+=correction;
      ankle.setFromMatrixPosition(shoe.bone.matrixWorld);
      toe.setFromMatrixPosition(shoe.tip.matrixWorld);
      const sx=ankle.x*.58+toe.x*.42,sz=ankle.z*.58+toe.z*.42;
      const lift=T.MathUtils.clamp(shoe.gap*5,0,1);
      shoe.patch.position.set(sx,groundHeight(sx,sz)+.013,sz);
      shoe.patch.scale.set((.35+lift*.10)*a.scale,1,(.61+lift*.08)*a.scale);
      shoe.patch.material.opacity=1-.80*lift;
      align(shoe.patch,sx,sz,Math.atan2(toe.x-ankle.x,toe.z-ankle.z));
    }
  }
  function updateShadow(actor){
    const {x,y,z}=actor.root.position;
    actor.contact.position.set(x,y+.011,z);
    actor.contact.scale.set(.85*actor.scale,1,1.04*actor.scale);
    align(actor.contact,x,z,actor.root.rotation.y);
    if(sun && sun.target){
      downSun.copy(sun.target.position).sub(sun.position);
      const length=Math.hypot(downSun.x,downSun.z);
      const reach=Math.min(3.0,.99*length/Math.max(1,Math.abs(downSun.y)));
      downSun.y=0;downSun.normalize();
      const dx=x+downSun.x*reach*.42,dz=z+downSun.z*reach*.42;
      actor.cast.visible=!collision(dx,dz)&&Math.abs(groundHeight(dx,dz)-y)<.13;
      actor.cast.position.set(dx,groundHeight(dx,dz)+.011,dz);
      align(actor.cast,dx,dz,Math.atan2(downSun.x,downSun.z));
      actor.cast.scale.set(.63*actor.scale,1,(reach+1)*actor.scale);
    }
  }
  const loader=new globalThis.ParkGLTFLoader().setMeshoptDecoder(meshopt);
  const parsed=new Map();
  function load(key){
    if(!parsed.has(key)){
      parsed.set(key,asset(modelData[key].url).then(bytes=>loader.parseAsync(bytes,'')));
    }
    return parsed.get(key);
  }
  function retarget(model, rig){
    const pelvis=model.scene.getObjectByName('Bip01_Pelvis');
    const sourcePelvis=rig.scene.getObjectByName('Bip01_Pelvis');
    const ratio=pelvis&&sourcePelvis?pelvis.position.y/sourcePelvis.position.y:1;
    const names=new Set();
    model.scene.traverse(o=>names.add(o.name));
    const clipInfo=Object.fromEntries(rig.parser.json.animations.map(a=>[a.name,a.extras??{}]));
    const uses=new Set(['idle','idle_breathe','idle_look_around','walk','stroll','talk','listen','sit_chair_idle','phone_text','wave']);
    const clips={};
    for(const clip of rig.animations){
      if(!uses.has(clip.name))continue;
      const tracks=[];
      for(const t of clip.tracks){
        const binding=T.PropertyBinding.parseTrackName(t.name);
        if(!names.has(binding.nodeName))continue;
        if(binding.propertyName==='position'){
          if(binding.nodeName!=='Bip01_Pelvis')continue;
          const values=t.values.slice();
          for(let i=0;i<values.length;i+=3){values[i]=0;values[i+1]*=ratio;values[i+2]=0;}
          tracks.push(new T.VectorKeyframeTrack(t.name,t.times,values,t.getInterpolation()));
        }else tracks.push(t);
      }
      clips[clip.name]=new T.AnimationClip(clip.name,clip.duration,tracks);
    }
    const toe=model.scene.getObjectByName('Bip01_L_Toe0'), ankle=model.scene.getObjectByName('Bip01_L_Foot');
    model.scene.updateWorldMatrix(true,true);
    const direction=toe&&ankle&&toe.getWorldPosition(point).z<ankle.getWorldPosition(future).z?Math.PI:0;
    return {scene:model.scene,clips,direction,speed:clipInfo.walk.speed*ratio,stroll:clipInfo.stroll.speed*ratio};
  }
  function brighten(source){
    source.traverse(node=>{
      if(!node.isMesh)return;
      const adapted=original=>{
        const mat=original.clone();
        if(mat.map && mat.isMeshStandardMaterial){
          mat.emissiveMap=mat.map;
          mat.emissive.setHex(0xffeee1);
          mat.emissiveIntensity=/head/i.test(mat.name)?.025:.008;
          mat.roughness=Math.max(.64,mat.roughness);
        }
        return mat;
      };
      node.material=Array.isArray(node.material)?node.material.map(adapted):adapted(node.material);
    });
  }
  function subtleExpression(actor,range){
    if(range>13)return;
    const t=elapsed+actor.phase*31, interval=4.2+actor.phase*2.15;
    const since=t%interval;
    const blink=since<.18?Math.sin(Math.PI*since/.18)**2*.92:0;
    for(const shape of actor.face){
      const {values,blinkL,blinkR,jaw,smileL,smileR}=shape;
      if(blinkL>=0)values[blinkL]=blink;
      if(blinkR>=0)values[blinkR]=blink;
      if(jaw>=0)values[jaw]=actor.mode==='talk'?.045+.085*Math.sin(t*8.5)**2:0;
      if(smileL>=0)values[smileL]=actor.circle?.08:0;
      if(smileR>=0)values[smileR]=actor.circle?.07:0;
    }
  }
  // The supplied long conversation clips start at rest. Pick several beats
  // where a hand actually rises, instead of restarting the first two seconds.
  function talkingBeats(actor){
    const hands=['L','R'].map(side=>actor.source.getObjectByName('Bip01_'+side+'_Hand'));
    const talk=actor.actions.talk,points=[];
    if(!talk||!hands.every(Boolean))return [0];
    talk.play();
    for(let t=1;t<talk.getClip().duration-2;t+=.45){
      actor.mixer.setTime(t);
      actor.root.updateMatrixWorld(true);
      points.push({t,height:Math.max(...hands.map(h=>h.matrixWorld.elements[13]))});
    }
    actor.mixer.stopAllAction();actor.mixer.setTime(0);
    const chosen=[];
    for(const p of points.sort((a,b)=>b.height-a.height)){
      if(chosen.every(t=>Math.abs(p.t-t)>3.25))chosen.push(p.t);
      if(chosen.length>=3)break;
    }
    return chosen.map(t=>t-.96);
  }
  function actorFrom(model,spec,index){
    const routeCurve=spec.path?route(spec.path):null;
    const fixed=spec.seat?spec.stand:spec.stand?nearest(spec.stand):null;
    if(!routeCurve&&!fixed)return null;
    const source=cloneSkeleton(model.scene), root=new T.Group();
    const skinNodes=[], face=[];
    source.rotation.y=model.direction;
    source.traverse(node=>{
      if(node.isSkinnedMesh){
        if(index>=16&&spec.model!=='walker'&&/body/.test(node.material.name)){
          const mat=node.material=node.material.clone();
          if(!node.geometry.attributes.cloth){
            const {skinIndex,skinWeight}=node.geometry.attributes;
            const weights=new Float32Array(skinIndex.count);
            for(let i=0;i<weights.length;i++)for(let k=0;k<4;k++){
              const bone=node.skeleton.bones[skinIndex.getComponent(i,k)];
              if(bone&&/Spine|Clavicle|UpperArm|Forearm/.test(bone.name))weights[i]+=skinWeight.getComponent(i,k);
            }
            node.geometry.setAttribute('cloth',new T.BufferAttribute(weights,1));
          }
          const tone=new T.Color([0x61898d,0xb3543b,0x5276a6,0x976197,0xb48d44,0x2d7564][Math.floor(index/5)%6]);
          mat.onBeforeCompile=shader=>{
            shader.uniforms.costume={value:tone};
            shader.vertexShader="attribute float cloth; varying float coat;\n"+shader.vertexShader.replace('#include <project_vertex>', '#include <project_vertex>\n coat=cloth;');
            shader.fragmentShader="uniform vec3 costume; varying float coat;\n"+shader.fragmentShader.replace('#include <map_fragment>', `#include <map_fragment>
              float mask=smoothstep(.12,.72,coat);
              float skin=step(diffuseColor.g*1.25,diffuseColor.r)*step(diffuseColor.b*1.02,diffuseColor.g);
              diffuseColor.rgb=mix(diffuseColor.rgb,dot(diffuseColor.rgb,vec3(.32,.55,.13))*(.38+1.55*costume),mask*(1.-skin)*.88);`);
          };
        }
        node.frustumCulled=false;skinNodes.push(node);}
      if(node.isMesh){node.receiveShadow=true;node.castShadow=false;}
      const dictionary=node.morphTargetDictionary;
      if(dictionary&&node.morphTargetInfluences)face.push({
        values:node.morphTargetInfluences, blinkL:dictionary.AK_09_EyeBlinkLeft??-1,
        blinkR:dictionary.AK_10_EyeBlinkRight??-1,jaw:dictionary.AK_25_JawOpen??-1,
        smileL:dictionary.AK_44_MouthSmileLeft??-1,smileR:dictionary.AK_45_MouthSmileRight??-1
      });
    });
    const scale=spec.scale??1;
    source.scale.setScalar(scale);
    root.add(source);
    const mixer=new T.AnimationMixer(source);
    const clips=model.clips;
    const actions=Object.fromEntries(Object.entries(clips).map(([name,clip])=>[name,mixer.clipAction(clip)]));
    const actor={root,source,mixer,actions,skinNodes,scale,index,key:spec.model,face,circle:spec.circle||null,
      sideOffset:0,bodyFloor:0,lookYaw:0,
      contact:shadow('contact'),cast:shadow('long'),curve:routeCurve,dist:0,direction:1,
      pause:0,speed:0,baseSpeed:spec.speed??0,stride:model.speed*scale,strollStride:model.stroll*scale,phase:spec.phase,
      groupGesture:spec.gesture??27+index*2.7,gestureEnd:0,mode:null,clipped:null,
      geometryClock:0,footBone:source.getObjectByName('Bip01_L_Foot'), travel:0};
    if(routeCurve){
      actor.length=routeCurve.getLength();
      actor.dist=Math.min(spec.start,actor.length*.78);
      routeCurve.getPointAt(actor.dist/actor.length,point);
      routeCurve.getPointAt(Math.min(.999,(actor.dist+.20)/actor.length),future);
      actor.root.rotation.y=Math.atan2(future.x-point.x,future.z-point.z);
      actor.speed=actor.baseSpeed;
    }else{
      point.set(fixed[0],0,fixed[1]);actor.root.rotation.y=spec.yaw;
    }
    const startX=point.x,startZ=point.z;
    crowd.add(root);
    if(actor.circle||spec.dance===2||spec.dance===4){actor.beats=talkingBeats(actor);actor.turn=0;}
    changeAction(actor,'idle',0);
    actor.mixer.update(.001);
    root.updateMatrixWorld(true);
    const floor=new T.Box3().setFromObject(actor.source,true).min.y;
    actor.bodyFloor=-floor-.006;
    actor.shoes=findSoles(actor,floor);
    // Fit a low closed walking shoe to each foot in bind space. A recessed
    // rubber outsole covers the old thin heel without changing the leg rig.
    if(spec.dance&&spec.model==='hiker'){
      const shoeMat=new T.MeshStandardMaterial({vertexColors:true,roughness:.83,side:T.DoubleSide});
      for(const {bone,tip,outline} of actor.shoes){
        const p=bone.getWorldPosition(new T.Vector3()),f=tip.getWorldPosition(new T.Vector3()).sub(p);
        f.y=0;f.normalize();
        const u=new T.Vector3(f.z,0,-f.x);
        let min=.1,max=0;
        for(const {obj,i} of outline.values()){
          obj.getVertexPosition(i,sample).applyMatrix4(obj.matrixWorld).sub(p);
          min=Math.min(min,sample.dot(f));max=Math.max(max,sample.dot(f));
        }
        const length=max-min+.018;
        const pos=[],idx=[],color=[];
        for(const [k,[y,w,col]] of [[.001,.94,0x373939],[.009,1,0xddd4be],[.021,1,0xd8cdb9],[.024,.99,0x425861],[.063,1.03,0x33424b],[.103,.93,0x354651],[.112,.01,0x252e36]].entries()){
          for(let j=0;j<20;j++){
            const angle=j*Math.PI/10,v=Math.cos(angle),t=Math.sign(v)*Math.pow(Math.abs(v),.73);
            const side=Math.sin(angle),b=Math.sign(side)*Math.pow(Math.abs(side),.72);
            const height=y>.03?y*(1-.54*Math.max(0,t)):y;
            const q=p.clone().addScaledVector(f,(max+min)*.5+t*length*.5*w).addScaledVector(u,.052*b*w);
            q.y=height+floor;
            pos.push(...bone.worldToLocal(q).toArray());color.push(...new T.Color(col).toArray());
            const a=k*20+j,h=k*20+(j+1)%20;
            if(k)idx.push(a-20,h-20,a,a,h-20,h);
          }
        }
        const g=new T.BufferGeometry();
        g.setAttribute('position',new T.Float32BufferAttribute(pos,3));
        g.setAttribute('color',new T.Float32BufferAttribute(color,3));g.setIndex(idx);g.computeVertexNormals();
        bone.add(new T.Mesh(g,shoeMat));
      }
    }
    root.position.set(startX,groundHeight(startX,startZ)+.006,startZ);
    source.position.y=actor.bodyFloor;
    kit.attach(actor,spec);root._seat=!!spec.seat;
    for(const o of [actor.contact,actor.cast,actor.umbrella?.grip,actor.bag,actor.phone,...actor.shoes.map(s=>s.patch)])if(o)o._driver=root;
    changeAction(actor,spec.seat?'sit_chair_idle':spec.phone?'phone_text':spec.dance?'idle_breathe':routeCurve?'walk':actor.circle?'listen':'idle',0);
    actor.mixer.update(.001);
    updateShadow(actor);
    return actor;
  }
  function changeAction(actor,mode,fade=.25){
    if(actor.mode===mode)return;
    const next=actor.actions[mode];
    if(!next)return;
    const previous=actor.mode&&actor.actions[actor.mode];
    next.reset();
    next.time=['idle','walk','stroll','listen','sit_chair_idle','phone_text','idle_breathe'].includes(mode)?next.getClip().duration*actor.phase:0;
    if(mode==='talk')next.time=actor.beats[actor.turn++%actor.beats.length];
    next.enabled=true;
    next.play();
    next.setEffectiveWeight(1);
    if(previous && fade)next.crossFadeFrom(previous,fade,false);
    else if(previous)previous.stop();
    actor.mode=mode;
  }
  function approachAngle(current,destination,smoothing){
    const delta=destination-current;
    const next=current+Math.atan2(Math.sin(delta),Math.cos(delta))*smoothing;
    return Math.atan2(Math.sin(next),Math.cos(next));
  }
  // A shared turn, not a pair of independent looping talk clips.
  const chat={speaker:0,stage:'pause',remaining:.63,turn:0,age:0,duration:.63,hold:0,cooldown:0,wet:false};
  let seed=2843;
  const unit=()=>((seed=(1664525*seed+1013904223)>>>0)/4294967296);
  function dialogue(dt,player,rain){
    const near=Math.hypot(player.x-6.96,player.z-12.04)<1.34;
    const arriving=rain>.27&&!chat.wet;
    if(rain<.11)chat.wet=false;
    if(arriving)chat.wet=true;
    if((near&&!chat.near&&chat.cooldown<=0)||arriving){
      chat.hold=arriving?2.12:1.47;chat.cooldown=5.3;chat.rainBreak=arriving;
    }
    chat.near=near;chat.cooldown-=dt;
    if(chat.hold>0){chat.hold-=dt;return}
    chat.remaining-=dt;chat.age+=dt;
    if(chat.remaining>0)return;
    if(chat.stage==='speak'){
      chat.stage='pause';chat.duration=.35+unit()*.87;
      chat.speaker=1-chat.speaker;
    }else{
      chat.turn++;chat.stage='speak';chat.duration=1.85+2.45*unit();chat.nod=.63+unit()*.54;
    }
    chat.remaining=chat.duration;chat.age=0;
  }
  function converse(a,dt,player){
    const o=actors[a.index===7?8:7],p=a.root.position,b=o.root.position;
    const facing=Math.atan2(b.x-p.x,b.z-p.z), interrupted=chat.hold>0;
    const speaking=!interrupted&&chat.stage==='speak'&&chat.speaker===a.index-7;
    const goal=interrupted&&!chat.rainBreak?Math.atan2(player.x-p.x,player.z-p.z):facing;
    const shift=Math.atan2(Math.sin(goal-facing),Math.cos(goal-facing));
    const side=a.index===7?1:-1;
    const turn=interrupted?T.MathUtils.clamp(shift,-.76,.76):
      speaking?side*.41*Math.sin(Math.PI*Math.min(1,chat.age/.98)):0;
    a.root.rotation.y=approachAngle(a.root.rotation.y,facing-side*.16+turn*.35,Math.min(1,dt*3));
    a.gaze+=(turn*.72+side*.1-a.gaze)*Math.min(1,dt*6);
    const beat=chat.age-chat.nod-.13*a.phase;
    a.nod=interrupted&&chat.rainBreak?-.24:!interrupted&&!speaking&&chat.stage==='speak'&&beat>=0&&beat<.58?.19*Math.sin(Math.PI*beat/.58)**2:0;
    changeAction(a,speaking?'talk':'listen',.36);
  }
  function waiting(a,dt,rain){
    const p=a.root.position,c=scene.userData.traffic;
    const d=c?p.z-c.z:Infinity;
    const w=a.waiting??={phone:0,look:0,age:0,next:0};
    w.age+=dt;
    if(w.age>w.next){w.end=w.age+2.1+unit()*2.8;w.next=w.end+3.61+unit()*4.4}
    const watch=d<35&&d> -6;
    const check=!watch&&(w.age<w.end||d>=35&&d<58);
    w.phone+=((check?1:0)-w.phone)*(1-Math.exp(-4.2*dt));
    const sight=c?Math.atan2(c.x-p.x,c.z-p.z):1.66;
    w.look+=((watch?1:0)-w.look)*(1-Math.exp(-3.9*dt));
    w.phase=check?'phone':watch?d< -1?'release':'watch':'wait';
    w.gap=d;
    const rest=1.66+.23*Math.cos(w.age*.88);
    const face=rest+w.look*(sight-rest);
    a.root.rotation.y=approachAngle(a.root.rotation.y,face*.66+1.71*.34,1-Math.exp(-3.2*dt));
    a.gaze=T.MathUtils.clamp(face-a.root.rotation.y,-.73,.73);
    a.nod=w.phone*.48-.045*w.look;
    changeAction(a,'idle_breathe',.34);
  }
  // Dedicated lanes across the open plaza. Weather can reverse the destination
  // at any distance. Only signed arc length changes, never the starting point.
  const escapes=[
    [16.12,-13.43, .28,.79,1.45],
    [12.68,-37.96, .94,1.51,-.95],
    [19.04,-16.34, .19,.84,-1.52],
    [10.58,-37.58, .53,1.39,1.12],
    [15.96,-37.55, .05,1.58,-.62]
  ];
  function flee(a,dt,rain,player){
    const i=a.spec.dance-1, [tx,tz,delay,pace,face]=escapes[i], [sx,sz]=a.spec.stand;
    const L=Math.hypot(tx-sx,tz-sz), dx=(tx-sx)/L,dz=(tz-sz)/L;
    const r=a.refuge??={wet:false,delay:0,at:0,goal:0,rest:0,cycle:0,weight:1};
    const wet=rain>.49||r.wet&&rain>.16;
    if(wet!==r.wet){
      r.wet=wet;r.delay=wet?delay:.96+delay*1.86;r.rest=0;r.cycle=0;
      r.goal=wet?L:0;
    }
    r.delay=Math.max(0,r.delay-dt);
    const delta=r.goal-r.at,sign=Math.sign(delta),remain=Math.abs(delta);
    const faceGoal=remain>.001?Math.atan2(dx*sign,dz*sign):wet?face+.14*Math.sin(elapsed*.7+i):a.spec.yaw;
    const yaw=a.root.rotation.y, diff=Math.atan2(Math.sin(faceGoal-yaw),Math.cos(faceGoal-yaw));
    a.nod=wet&&r.delay>0?-.24*Math.sin(Math.PI*r.delay/(delay||.1)):0;
    const atHome=!wet&&r.at<.001&&Math.abs(diff)<.07;
    r.weight=T.MathUtils.clamp(r.weight+dt*(atHome?1.35:-2.2),0,1);
    if(!r.delay)a.root.rotation.y=yaw+T.MathUtils.clamp(diff,-dt*3.23,dt*3.23);
    if(remain<=.001&&wet&&a.umbrella){
      r.rest+=dt;
      if(r.rest>4.8+i*.91){
        r.rest=0;r.goal=++r.cycle%2?L*.23:L;
      }
    }
    let step=0;const factor=parkSite.rate(a.root.position.x,a.root.position.z,dx,dz);
    if(!r.delay&&remain>.001&&Math.abs(diff)<.17){
      const target=Math.min(pace*(wet?1:.84),Math.sqrt(4.2*remain));
      step=Math.min(remain,dt*Math.min(target,a.speed+dt*3.55)/factor);
      const x=sx+dx*(r.at+step*sign),z=sz+dz*(r.at+step*sign);
      if(collision(x,z)||Math.hypot(x-player.x,z-player.z)<.44)step=0;
      if(step>0){
        r.at+=step*sign;a.travel+=step*factor;
        a.root.position.set(x,groundHeight(x,z)+.006,z);
      }
    }
    a.speed=step*factor/dt;
    if(step>0){
      const mode=a.umbrella?'stroll':'walk';
      changeAction(a,mode,.16);
      a.actions[mode].setEffectiveTimeScale(a.speed/(a.umbrella?a.strollStride:a.stride));
    }else{
      const shelter=wet&&remain<.001&&r.at>6;
      const seeing=shelter&&i===4?'idle_look_around':'idle_breathe';
      if(shelter&&i!==4){
        const beat=(elapsed+1.36)%8.43;
        const speak=i===1?beat<2.82:beat>3.69&&beat<6.72;
        a.nod=!speak&&Math.cos(beat*3.13)>.17?.127*Math.sin(beat*3.13):0;
        changeAction(a,speak?'talk':'listen',.41);
      }else changeAction(a,seeing,.27);
    }
  }
  function navigate(actor,dt,player,rain){
    if(actor.spec.wait)return waiting(actor,dt,rain);
    if(actor.circle)return converse(actor,dt,player);
    if(actor.spec.dance)return flee(actor,dt,rain,player);
    const root=actor.root;
    if(actor.spec.seat||actor.spec.phone)return;
    if(actor.spec.greet){
      if(actor.mode==='wave'&&elapsed>actor.stopWave)changeAction(actor,'idle_breathe',.4);
      if(elapsed>(actor.nextWave??.6)){
        changeAction(actor,'wave',.38);actor.stopWave=elapsed+actor.actions.wave.getClip().duration-.35;actor.nextWave=elapsed+13+actor.phase*4;
      }return;
    }
    if(!actor.curve){
      if(actor.circle){
        const speaker=actors.find(a=>a!==actor&&a.circle&&a.mode==='talk');
        const focus=speaker?speaker.root.position:{x:actor.circle[0],z:actor.circle[1]};
        const aim=Math.atan2(focus.x-root.position.x,focus.z-root.position.z)+Math.sin(elapsed*.62+actor.phase*6)*.085;
        root.rotation.y=approachAngle(root.rotation.y,aim,Math.min(1,dt*1.9));
      }
      if(elapsed>=actor.groupGesture){
        const mode=actor.circle?'talk':'idle_look_around';
        if(actor.circle&&actors.some(a=>a!==actor&&a.circle&&a.mode==='talk'))return;
        changeAction(actor,mode,.43);
        actor.gestureEnd=elapsed+(actor.circle?2.3+actor.phase*.64:3.7);
        actor.groupGesture=elapsed+(actor.circle?13.8:17+actor.index*1.2);
      }else if(actor.mode!=='idle'&&actor.mode!=='listen'&&elapsed>=actor.gestureEnd)
        changeAction(actor,actor.circle?'listen':'idle',.45);
      return;
    }
    if(actor.pause>0){if(actor.pause<1.1){actor.curve.getPointAt(Math.min(1,Math.max(0,(actor.dist+actor.direction*.55)/actor.length)),point);root.rotation.y=approachAngle(root.rotation.y,Math.atan2(point.x-root.position.x,point.z-root.position.z),Math.min(1,dt*3.7));}
      actor.pause-=dt;
      return;
    }
    const ahead=Math.max(0,Math.min(actor.length,actor.dist+actor.direction*.88));
    actor.curve.getPointAt(ahead/actor.length,future);
    actor.curve.getPointAt(actor.dist/actor.length,point);
    const angle=Math.atan2(future.x-point.x,future.z-point.z);
    const sideX=Math.cos(angle),sideZ=-Math.sin(angle);
    const humanGap=Math.hypot(player.x-future.x,player.z-future.z);
    const blocker=actors.find(other=>other!==actor&&Math.hypot(other.root.position.x-future.x,other.root.position.z-future.z)<(actor.open>.5&&other.open>.5?1.23:.69));
    let targetOffset=0;
    if(humanGap<.85||blocker){
      const obstacle=blocker?blocker.root.position:player;
      const sign=blocker&&blocker.curve?1:(obstacle.x-future.x)*sideX+(obstacle.z-future.z)*sideZ>0?-1:1;
      for(const side of [sign,-sign]){
        if(clear(future.x+sideX*side*.53,future.z+sideZ*side*.53)){targetOffset=side*.53;break;}
      }
    }
    actor.sideOffset+=(targetOffset-actor.sideOffset)*Math.min(1,dt*1.9);
    const untilEnd=actor.direction>0?actor.length-actor.dist:actor.dist;
    const wait=(humanGap<.54||blocker)&&Math.abs(actor.sideOffset)<.27;
    const speed=wait?0:actor.baseSpeed*Math.min(1,.24+untilEnd*1.15);
    actor.speed+=(speed-actor.speed)*Math.min(1,dt*4.3);
    const scaleRate=parkSite.rate(point.x,point.z,future.x-point.x,future.z-point.z);
    const next=Math.max(0,Math.min(actor.length,actor.dist+actor.direction*actor.speed*dt/scaleRate));
    actor.curve.getPointAt(next/actor.length,point);
    const x=point.x+sideX*actor.sideOffset,z=point.z+sideZ*actor.sideOffset;
    const occupied=actors.some(other=>other!==actor&&Math.hypot(other.root.position.x-x,other.root.position.z-z)<.40);
    if(!clear(x,z)||occupied||Math.hypot(x-player.x,z-player.z)<.27){
      actor.speed=0;
      changeAction(actor,'idle',.24);
      return;
    }
    const distance=Math.hypot(root.position.x-x,root.position.z-z);
    if(distance>.003)root.rotation.y=approachAngle(root.rotation.y,Math.atan2(x-root.position.x,z-root.position.z),Math.min(1,dt*5.5));
    actor.travel+=Math.abs(next-actor.dist)*scaleRate;
    const moved=Math.abs(next-actor.dist)*scaleRate;
    actor.dist=next;
    root.position.set(x,groundHeight(x,z)+.006,z);
    const end=actor.direction>0?next>=actor.length-.001:next<=.001;
    if(end){
      actor.direction*=-1;
      actor.speed=0;
      actor.pause=1.4+actor.phase*1.8;
      changeAction(actor,'idle',.27);
    }else if(moved>.0015){
      const slow=actor.speed<.65;
      const move=slow?'stroll':'walk';
      changeAction(actor,move,.28);
      actor.actions[move].setEffectiveTimeScale(Math.max(.23,Math.min(1.32,
        distance/((slow?actor.strollStride:actor.stride)*Math.max(dt,.0001)))));

    }else changeAction(actor,'idle',.26);
  }
  function update(now,player,rain=0){scene.userData.cover.length=0;
    const dt=prior===null?0:Math.max(0,Math.min(.15,now-prior));
    prior=now;elapsed+=dt;
    if(!player)return;
    dialogue(dt,player,rain);
    for(const actor of actors){
      const p=actor.root.position;
      const range=window.collectAssembly?3:Math.hypot(p.x-player.x,p.z-player.z);
      const visible=range<40&&range>.52;
      // Cull the whole rig behind the observer. Navigation keeps running out of view.
      const look=scene.userData.look;
      const drawn=visible&&(!look||range<4||(p.x-player.x)*look.x+(p.z-player.z)*look.z>-.18*range);
      actor.source.visible=drawn;
      if(actor.bag)actor.bag.visible=drawn;
      if(actor.phone)actor.phone.visible=drawn;
      if(actor.umbrella)actor.umbrella.grip.visible=false;
      actor.root.visible=visible;actor.contact.visible=drawn;actor.cast.visible=drawn;
      if(dt)navigate(actor,dt,player,rain);
      for(const shoe of actor.shoes)shoe.patch.visible=drawn&&range<14;
      if(!drawn){actor.drawn=false;continue;}
      actor.geometryClock+=dt;
      const interval=range>30?.17:range>18?.09:range>10?.045:0;
      if(!actor.drawn||actor.geometryClock>=interval){actor.drawn=true;
        kit.restore(actor);
        actor.mixer.update(actor.geometryClock);
        kit.pose(actor,elapsed,rain);
        subtleExpression(actor,range);
        actor.geometryClock=0;
      }
      fitSoles(actor,range);
      kit.place(actor,elapsed,range);updateShadow(actor);
    }
  }
  update.ready=Promise.all(Object.keys(modelData).filter(key=>modelData[key].rig).map(async key=>{
    try{
      const [avatar,rig]=await Promise.all([load(key),load(modelData[key].rig)]);
      brighten(avatar.scene);
      const m=retarget(avatar,rig);
      if(!m.clips.walk||!m.clips.idle)throw Error('Missing walk or idle');
      return [key,m];
    }catch(error){console.warn('行人资源加载失败',key,error);return [key,null];}
  })).then(entries=>{
    const models=Object.fromEntries(entries);
    scene.userData.streetlifeRigLibrary={models,clone:cloneSkeleton,props:propsKit};
    peoplePlan.forEach((spec,i)=>{
      if(models[spec.model]){
        const actor=actorFrom(models[spec.model],spec,i);
        if(actor)actors.push(actor);
      }
    });
    return actors.length;
  });
  update.inspect=()=>actors.map(a=>({
    waiting:a.waiting,turn:a.circle?chat:undefined,nod:a.nod,gaze:a.gaze,refuge:a.refuge,propGap:a.waiting&&a.phone?a.phone.position.distanceTo(a.anatomy.L_Hand.getWorldPosition(foot)):a.phone?a.phone.position.distanceTo(a.anatomy.R_Hand.getWorldPosition(foot)):a.bag?a.bag.position.distanceTo(a.anatomy.L_Hand.getWorldPosition(foot)):a.open>.96?a.umbrella.grip.position.distanceTo(a.anatomy.R_Hand.getWorldPosition(foot)):null,seat:a.spec.seat,dance:a.pose,open:a.open,bag:!!a.bag,phone:!!a.phone,hip:a.anatomy.Pelvis.getWorldPosition(foot).toArray(),hands:[a.anatomy.L_Hand,a.anatomy.R_Hand].map(b=>b.getWorldPosition(foot).toArray()),index:a.index,key:a.key,visible:a.root.visible,contact:a.contact.visible,length:a.length,soles:a.shoes.map(s=>[s.gap,s.patch.visible,s.outline.size]),walking:!!a.curve,mode:a.mode,x:a.root.position.x,y:a.root.position.y,z:a.root.position.z,
    yaw:a.root.rotation.y,ground:groundHeight(a.root.position.x,a.root.position.z),travel:a.travel,
    foot:a.footBone? a.footBone.getWorldPosition(foot).toArray():null,stride:a.stride,skinned:a.skinNodes.length,face:a.face.length,hand:a.circle?Math.max(...['L','R'].map(side=>a.source.getObjectByName('Bip01_'+side+'_Hand').matrixWorld.elements[13])):null,modelYaw:a.source.rotation.y,soleOffset:a.bodyFloor
  }));
  return update;
}



// Local gestures. Directions are specified in each pedestrian's forward frame.
const extras=[
  {model:'hiker',stand:[16.8,-15.2],dance:1,yaw:.97,phase:.34,scale:1.025},
  {model:'walker',stand:[14.86,-13.06],dance:2,yaw:.99,phase:.19,scale:.983},
  {model:'dog',stand:[17.94,-17.52],dance:3,yaw:1.02,phase:.51,scale:.995},
  {model:'visitor',stand:[13.29,-16.04],dance:4,yaw:1.04,phase:.12,scale:1.04},
  {model:'sport',stand:[15.86,-18.53],dance:5,yaw:1.11,phase:.67,scale:.95},
  {model:'dog',seat:true,stand:[39.97,24.54],yaw:-1.65,phase:.33,scale:.99},
  {model:'visitor',seat:true,stand:[39.98,25.43],yaw:-1.38,phase:.67,scale:.97},
  {model:'walker',stand:[51.97,-36.97],yaw:-2.53,phase:.11,scale:1.02,bag:true,shop:true},
  {model:'sport',stand:[48.09,-56.37],yaw:2.14,phase:.65,scale:1.015,phone:true},
  {model:'hiker',path:[[30.4,-58.5],[44,-58.66],[54.3,-58.43]],start:15.1,speed:.78,phase:.55,scale:.95,bag:true},
  {model:'walker',stand:[14.6,53.14],yaw:2.58,phase:.16,scale:.98,phone:true},
  {model:'cyclist',path:[[21.7,57.53],[15.9,57.6],[7,57.68]],start:4.07,speed:.77,phase:.81,scale:.956,bag:true},
  {model:'dog',path:[[27,2.95],[21,3.13],[15.8,3.65],[7.2,4.23]],start:3.2,speed:.87,phase:.42,scale:.97,bag:true},
  {model:'cyclist',stand:[21.08,5.4],yaw:1.91,phase:.78,scale:1.03,greet:true},
  {model:'hiker',path:[[17,-5.81],[8.14,-6.06],[-5,-6.28]],start:6.28,speed:.87,phase:.78,scale:.955},
  {model:'hiker',stand:[-44.72,-25.5],yaw:1.71,phase:.2,scale:1.013,phone:true,wait:true},
  {model:'sport',path:[[38,-33.81],[44.47,-33.85],[52.35,-33.58]],start:2.2,speed:.72,phase:.22,scale:.982,bag:true},
  {model:'dog',stand:[31.22,-55.19],yaw:-1.7,phase:.19,scale:1.04,greet:true}
];
peoplePlan.push(...extras);
function propsKit(T,scene,crowd){
  const vec=(...a)=>new T.Vector3(...a),up=vec(0,1,0),cube=(()=>{const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute([-0.4449999928474426,-0.4449999928474426,-0.5,-0.4449999928474426,-0.4724639058113098,-0.49265220761299133,-0.4713016450405121,-0.4713016450405121,-0.4855147898197174,-0.4449999928474426,-0.4449999928474426,-0.5,-0.4713016450405121,-0.4713016450405121,-0.4855147898197174,-0.4724639058113098,-0.4449999928474426,-0.49265220761299133,-0.4449999928474426,-0.4724639058113098,-0.49265220761299133,-0.4449999928474426,-0.49265220761299133,-0.4724639058113098,-0.4713016450405121,-0.4855147898197174,-0.4713016450405121,-0.4449999928474426,-0.4724639058113098,-0.49265220761299133,-0.4713016450405121,-0.4855147898197174,-0.4713016450405121,-0.4713016450405121,-0.4713016450405121,-0.4855147898197174,-0.4449999928474426,-0.5,-0.4449999928474426,-0.4724639058113098,-0.49265220761299133,-0.4449999928474426,-0.4713016450405121,-0.4855147898197174,-0.4713016450405121,-0.4449999928474426,-0.5,-0.4449999928474426,-0.4713016450405121,-0.4855147898197174,-0.4713016450405121,-0.4449999928474426,-0.49265220761299133,-0.4724639058113098,-0.4724639058113098,-0.49265220761299133,-0.4449999928474426,-0.49265220761299133,-0.4724639058113098,-0.4449999928474426,-0.4855147898197174,-0.4713016450405121,-0.4713016450405121,-0.4724639058113098,-0.49265220761299133,-0.4449999928474426,-0.4855147898197174,-0.4713016450405121,-0.4713016450405121,-0.4713016450405121,-0.4855147898197174,-0.4713016450405121,-0.5,-0.4449999928474426,-0.4449999928474426,-0.49265220761299133,-0.4449999928474426,-0.4724639058113098,-0.4855147898197174,-0.4713016450405121,-0.4713016450405121,-0.5,-0.4449999928474426,-0.4449999928474426,-0.4855147898197174,-0.4713016450405121,-0.4713016450405121,-0.49265220761299133,-0.4724639058113098,-0.4449999928474426,-0.49265220761299133,-0.4449999928474426,-0.4724639058113098,-0.4724639058113098,-0.4449999928474426,-0.49265220761299133,-0.4713016450405121,-0.4713016450405121,-0.4855147898197174,-0.49265220761299133,-0.4449999928474426,-0.4724639058113098,-0.4713016450405121,-0.4713016450405121,-0.4855147898197174,-0.4855147898197174,-0.4713016450405121,-0.4713016450405121,-0.4713016450405121,-0.4713016450405121,-0.4855147898197174,-0.4713016450405121,-0.4855147898197174,-0.4713016450405121,-0.4855147898197174,-0.4713016450405121,-0.4713016450405121,-0.4449999928474426,-0.5,0.4449999928474426,-0.4449999928474426,-0.49265220761299133,0.4724639058113098,-0.4713016450405121,-0.4855147898197174,0.4713016450405121,-0.4449999928474426,-0.5,0.4449999928474426,-0.4713016450405121,-0.4855147898197174,0.4713016450405121,-0.4724639058113098,-0.49265220761299133,0.4449999928474426,-0.4449999928474426,-0.49265220761299133,0.4724639058113098,-0.4449999928474426,-0.4724639058113098,0.49265220761299133,-0.4713016450405121,-0.4713016450405121,0.4855147898197174,-0.4449999928474426,-0.49265220761299133,0.4724639058113098,-0.4713016450405121,-0.4713016450405121,0.4855147898197174,-0.4713016450405121,-0.4855147898197174,0.4713016450405121,-0.4449999928474426,-0.4449999928474426,0.5,-0.4724639058113098,-0.4449999928474426,0.49265220761299133,-0.4713016450405121,-0.4713016450405121,0.4855147898197174,-0.4449999928474426,-0.4449999928474426,0.5,-0.4713016450405121,-0.4713016450405121,0.4855147898197174,-0.4449999928474426,-0.4724639058113098,0.49265220761299133,-0.4724639058113098,-0.4449999928474426,0.49265220761299133,-0.49265220761299133,-0.4449999928474426,0.4724639058113098,-0.4855147898197174,-0.4713016450405121,0.4713016450405121,-0.4724639058113098,-0.4449999928474426,0.49265220761299133,-0.4855147898197174,-0.4713016450405121,0.4713016450405121,-0.4713016450405121,-0.4713016450405121,0.4855147898197174,-0.5,-0.4449999928474426,0.4449999928474426,-0.49265220761299133,-0.4724639058113098,0.4449999928474426,-0.4855147898197174,-0.4713016450405121,0.4713016450405121,-0.5,-0.4449999928474426,0.4449999928474426,-0.4855147898197174,-0.4713016450405121,0.4713016450405121,-0.49265220761299133,-0.4449999928474426,0.4724639058113098,-0.49265220761299133,-0.4724639058113098,0.4449999928474426,-0.4724639058113098,-0.49265220761299133,0.4449999928474426,-0.4713016450405121,-0.4855147898197174,0.4713016450405121,-0.49265220761299133,-0.4724639058113098,0.4449999928474426,-0.4713016450405121,-0.4855147898197174,0.4713016450405121,-0.4855147898197174,-0.4713016450405121,0.4713016450405121,-0.4713016450405121,-0.4855147898197174,0.4713016450405121,-0.4713016450405121,-0.4713016450405121,0.4855147898197174,-0.4855147898197174,-0.4713016450405121,0.4713016450405121,-0.4449999928474426,0.4449999928474426,-0.5,-0.4724639058113098,0.4449999928474426,-0.49265220761299133,-0.4713016450405121,0.4713016450405121,-0.4855147898197174,-0.4449999928474426,0.4449999928474426,-0.5,-0.4713016450405121,0.4713016450405121,-0.4855147898197174,-0.4449999928474426,0.4724639058113098,-0.49265220761299133,-0.4724639058113098,0.4449999928474426,-0.49265220761299133,-0.49265220761299133,0.4449999928474426,-0.4724639058113098,-0.4855147898197174,0.4713016450405121,-0.4713016450405121,-0.4724639058113098,0.4449999928474426,-0.49265220761299133,-0.4855147898197174,0.4713016450405121,-0.4713016450405121,-0.4713016450405121,0.4713016450405121,-0.4855147898197174,-0.5,0.4449999928474426,-0.4449999928474426,-0.49265220761299133,0.4724639058113098,-0.4449999928474426,-0.4855147898197174,0.4713016450405121,-0.4713016450405121,-0.5,0.4449999928474426,-0.4449999928474426,-0.4855147898197174,0.4713016450405121,-0.4713016450405121,-0.49265220761299133,0.4449999928474426,-0.4724639058113098,-0.49265220761299133,0.4724639058113098,-0.4449999928474426,-0.4724639058113098,0.49265220761299133,-0.4449999928474426,-0.4713016450405121,0.4855147898197174,-0.4713016450405121,-0.49265220761299133,0.4724639058113098,-0.4449999928474426,-0.4713016450405121,0.4855147898197174,-0.4713016450405121,-0.4855147898197174,0.4713016450405121,-0.4713016450405121,-0.4449999928474426,0.5,-0.4449999928474426,-0.4449999928474426,0.49265220761299133,-0.4724639058113098,-0.4713016450405121,0.4855147898197174,-0.4713016450405121,-0.4449999928474426,0.5,-0.4449999928474426,-0.4713016450405121,0.4855147898197174,-0.4713016450405121,-0.4724639058113098,0.49265220761299133,-0.4449999928474426,-0.4449999928474426,0.49265220761299133,-0.4724639058113098,-0.4449999928474426,0.4724639058113098,-0.49265220761299133,-0.4713016450405121,0.4713016450405121,-0.4855147898197174,-0.4449999928474426,0.49265220761299133,-0.4724639058113098,-0.4713016450405121,0.4713016450405121,-0.4855147898197174,-0.4713016450405121,0.4855147898197174,-0.4713016450405121,-0.4713016450405121,0.4713016450405121,-0.4855147898197174,-0.4855147898197174,0.4713016450405121,-0.4713016450405121,-0.4713016450405121,0.4855147898197174,-0.4713016450405121,-0.4449999928474426,0.4449999928474426,0.5,-0.4449999928474426,0.4724639058113098,0.49265220761299133,-0.4713016450405121,0.4713016450405121,0.4855147898197174,-0.4449999928474426,0.4449999928474426,0.5,-0.4713016450405121,0.4713016450405121,0.4855147898197174,-0.4724639058113098,0.4449999928474426,0.49265220761299133,-0.4449999928474426,0.4724639058113098,0.49265220761299133,-0.4449999928474426,0.49265220761299133,0.4724639058113098,-0.4713016450405121,0.4855147898197174,0.4713016450405121,-0.4449999928474426,0.4724639058113098,0.49265220761299133,-0.4713016450405121,0.4855147898197174,0.4713016450405121,-0.4713016450405121,0.4713016450405121,0.4855147898197174,-0.4449999928474426,0.5,0.4449999928474426,-0.4724639058113098,0.49265220761299133,0.4449999928474426,-0.4713016450405121,0.4855147898197174,0.4713016450405121,-0.4449999928474426,0.5,0.4449999928474426,-0.4713016450405121,0.4855147898197174,0.4713016450405121,-0.4449999928474426,0.49265220761299133,0.4724639058113098,-0.4724639058113098,0.49265220761299133,0.4449999928474426,-0.49265220761299133,0.4724639058113098,0.4449999928474426,-0.4855147898197174,0.4713016450405121,0.4713016450405121,-0.4724639058113098,0.49265220761299133,0.4449999928474426,-0.4855147898197174,0.4713016450405121,0.4713016450405121,-0.4713016450405121,0.4855147898197174,0.4713016450405121,-0.5,0.4449999928474426,0.4449999928474426,-0.49265220761299133,0.4449999928474426,0.4724639058113098,-0.4855147898197174,0.4713016450405121,0.4713016450405121,-0.5,0.4449999928474426,0.4449999928474426,-0.4855147898197174,0.4713016450405121,0.4713016450405121,-0.49265220761299133,0.4724639058113098,0.4449999928474426,-0.49265220761299133,0.4449999928474426,0.4724639058113098,-0.4724639058113098,0.4449999928474426,0.49265220761299133,-0.4713016450405121,0.4713016450405121,0.4855147898197174,-0.49265220761299133,0.4449999928474426,0.4724639058113098,-0.4713016450405121,0.4713016450405121,0.4855147898197174,-0.4855147898197174,0.4713016450405121,0.4713016450405121,-0.4713016450405121,0.4713016450405121,0.4855147898197174,-0.4713016450405121,0.4855147898197174,0.4713016450405121,-0.4855147898197174,0.4713016450405121,0.4713016450405121,0.4449999928474426,-0.4449999928474426,-0.5,0.4724639058113098,-0.4449999928474426,-0.49265220761299133,0.4713016450405121,-0.4713016450405121,-0.4855147898197174,0.4449999928474426,-0.4449999928474426,-0.5,0.4713016450405121,-0.4713016450405121,-0.4855147898197174,0.4449999928474426,-0.4724639058113098,-0.49265220761299133,0.4724639058113098,-0.4449999928474426,-0.49265220761299133,0.49265220761299133,-0.4449999928474426,-0.4724639058113098,0.4855147898197174,-0.4713016450405121,-0.4713016450405121,0.4724639058113098,-0.4449999928474426,-0.49265220761299133,0.4855147898197174,-0.4713016450405121,-0.4713016450405121,0.4713016450405121,-0.4713016450405121,-0.4855147898197174,0.5,-0.4449999928474426,-0.4449999928474426,0.49265220761299133,-0.4724639058113098,-0.4449999928474426,0.4855147898197174,-0.4713016450405121,-0.4713016450405121,0.5,-0.4449999928474426,-0.4449999928474426,0.4855147898197174,-0.4713016450405121,-0.4713016450405121,0.49265220761299133,-0.4449999928474426,-0.4724639058113098,0.49265220761299133,-0.4724639058113098,-0.4449999928474426,0.4724639058113098,-0.49265220761299133,-0.4449999928474426,0.4713016450405121,-0.4855147898197174,-0.4713016450405121,0.49265220761299133,-0.4724639058113098,-0.4449999928474426,0.4713016450405121,-0.4855147898197174,-0.4713016450405121,0.4855147898197174,-0.4713016450405121,-0.4713016450405121,0.4449999928474426,-0.5,-0.4449999928474426,0.4449999928474426,-0.49265220761299133,-0.4724639058113098,0.4713016450405121,-0.4855147898197174,-0.4713016450405121,0.4449999928474426,-0.5,-0.4449999928474426,0.4713016450405121,-0.4855147898197174,-0.4713016450405121,0.4724639058113098,-0.49265220761299133,-0.4449999928474426,0.4449999928474426,-0.49265220761299133,-0.4724639058113098,0.4449999928474426,-0.4724639058113098,-0.49265220761299133,0.4713016450405121,-0.4713016450405121,-0.4855147898197174,0.4449999928474426,-0.49265220761299133,-0.4724639058113098,0.4713016450405121,-0.4713016450405121,-0.4855147898197174,0.4713016450405121,-0.4855147898197174,-0.4713016450405121,0.4713016450405121,-0.4713016450405121,-0.4855147898197174,0.4855147898197174,-0.4713016450405121,-0.4713016450405121,0.4713016450405121,-0.4855147898197174,-0.4713016450405121,0.4449999928474426,-0.4449999928474426,0.5,0.4449999928474426,-0.4724639058113098,0.49265220761299133,0.4713016450405121,-0.4713016450405121,0.4855147898197174,0.4449999928474426,-0.4449999928474426,0.5,0.4713016450405121,-0.4713016450405121,0.4855147898197174,0.4724639058113098,-0.4449999928474426,0.49265220761299133,0.4449999928474426,-0.4724639058113098,0.49265220761299133,0.4449999928474426,-0.49265220761299133,0.4724639058113098,0.4713016450405121,-0.4855147898197174,0.4713016450405121,0.4449999928474426,-0.4724639058113098,0.49265220761299133,0.4713016450405121,-0.4855147898197174,0.4713016450405121,0.4713016450405121,-0.4713016450405121,0.4855147898197174,0.4449999928474426,-0.5,0.4449999928474426,0.4724639058113098,-0.49265220761299133,0.4449999928474426,0.4713016450405121,-0.4855147898197174,0.4713016450405121,0.4449999928474426,-0.5,0.4449999928474426,0.4713016450405121,-0.4855147898197174,0.4713016450405121,0.4449999928474426,-0.49265220761299133,0.4724639058113098,0.4724639058113098,-0.49265220761299133,0.4449999928474426,0.49265220761299133,-0.4724639058113098,0.4449999928474426,0.4855147898197174,-0.4713016450405121,0.4713016450405121,0.4724639058113098,-0.49265220761299133,0.4449999928474426,0.4855147898197174,-0.4713016450405121,0.4713016450405121,0.4713016450405121,-0.4855147898197174,0.4713016450405121,0.5,-0.4449999928474426,0.4449999928474426,0.49265220761299133,-0.4449999928474426,0.4724639058113098,0.4855147898197174,-0.4713016450405121,0.4713016450405121,0.5,-0.4449999928474426,0.4449999928474426,0.4855147898197174,-0.4713016450405121,0.4713016450405121,0.49265220761299133,-0.4724639058113098,0.4449999928474426,0.49265220761299133,-0.4449999928474426,0.4724639058113098,0.4724639058113098,-0.4449999928474426,0.49265220761299133,0.4713016450405121,-0.4713016450405121,0.4855147898197174,0.49265220761299133,-0.4449999928474426,0.4724639058113098,0.4713016450405121,-0.4713016450405121,0.4855147898197174,0.4855147898197174,-0.4713016450405121,0.4713016450405121,0.4713016450405121,-0.4713016450405121,0.4855147898197174,0.4713016450405121,-0.4855147898197174,0.4713016450405121,0.4855147898197174,-0.4713016450405121,0.4713016450405121,0.4449999928474426,0.4449999928474426,-0.5,0.4449999928474426,0.4724639058113098,-0.49265220761299133,0.4713016450405121,0.4713016450405121,-0.4855147898197174,0.4449999928474426,0.4449999928474426,-0.5,0.4713016450405121,0.4713016450405121,-0.4855147898197174,0.4724639058113098,0.4449999928474426,-0.49265220761299133,0.4449999928474426,0.4724639058113098,-0.49265220761299133,0.4449999928474426,0.49265220761299133,-0.4724639058113098,0.4713016450405121,0.4855147898197174,-0.4713016450405121,0.4449999928474426,0.4724639058113098,-0.49265220761299133,0.4713016450405121,0.4855147898197174,-0.4713016450405121,0.4713016450405121,0.4713016450405121,-0.4855147898197174,0.4449999928474426,0.5,-0.4449999928474426,0.4724639058113098,0.49265220761299133,-0.4449999928474426,0.4713016450405121,0.4855147898197174,-0.4713016450405121,0.4449999928474426,0.5,-0.4449999928474426,0.4713016450405121,0.4855147898197174,-0.4713016450405121,0.4449999928474426,0.49265220761299133,-0.4724639058113098,0.4724639058113098,0.49265220761299133,-0.4449999928474426,0.49265220761299133,0.4724639058113098,-0.4449999928474426,0.4855147898197174,0.4713016450405121,-0.4713016450405121,0.4724639058113098,0.49265220761299133,-0.4449999928474426,0.4855147898197174,0.4713016450405121,-0.4713016450405121,0.4713016450405121,0.4855147898197174,-0.4713016450405121,0.5,0.4449999928474426,-0.4449999928474426,0.49265220761299133,0.4449999928474426,-0.4724639058113098,0.4855147898197174,0.4713016450405121,-0.4713016450405121,0.5,0.4449999928474426,-0.4449999928474426,0.4855147898197174,0.4713016450405121,-0.4713016450405121,0.49265220761299133,0.4724639058113098,-0.4449999928474426,0.49265220761299133,0.4449999928474426,-0.4724639058113098,0.4724639058113098,0.4449999928474426,-0.49265220761299133,0.4713016450405121,0.4713016450405121,-0.4855147898197174,0.49265220761299133,0.4449999928474426,-0.4724639058113098,0.4713016450405121,0.4713016450405121,-0.4855147898197174,0.4855147898197174,0.4713016450405121,-0.4713016450405121,0.4713016450405121,0.4713016450405121,-0.4855147898197174,0.4713016450405121,0.4855147898197174,-0.4713016450405121,0.4855147898197174,0.4713016450405121,-0.4713016450405121,0.4449999928474426,0.4449999928474426,0.5,0.4724639058113098,0.4449999928474426,0.49265220761299133,0.4713016450405121,0.4713016450405121,0.4855147898197174,0.4449999928474426,0.4449999928474426,0.5,0.4713016450405121,0.4713016450405121,0.4855147898197174,0.4449999928474426,0.4724639058113098,0.49265220761299133,0.4724639058113098,0.4449999928474426,0.49265220761299133,0.49265220761299133,0.4449999928474426,0.4724639058113098,0.4855147898197174,0.4713016450405121,0.4713016450405121,0.4724639058113098,0.4449999928474426,0.49265220761299133,0.4855147898197174,0.4713016450405121,0.4713016450405121,0.4713016450405121,0.4713016450405121,0.4855147898197174,0.5,0.4449999928474426,0.4449999928474426,0.49265220761299133,0.4724639058113098,0.4449999928474426,0.4855147898197174,0.4713016450405121,0.4713016450405121,0.5,0.4449999928474426,0.4449999928474426,0.4855147898197174,0.4713016450405121,0.4713016450405121,0.49265220761299133,0.4449999928474426,0.4724639058113098,0.49265220761299133,0.4724639058113098,0.4449999928474426,0.4724639058113098,0.49265220761299133,0.4449999928474426,0.4713016450405121,0.4855147898197174,0.4713016450405121,0.49265220761299133,0.4724639058113098,0.4449999928474426,0.4713016450405121,0.4855147898197174,0.4713016450405121,0.4855147898197174,0.4713016450405121,0.4713016450405121,0.4449999928474426,0.5,0.4449999928474426,0.4449999928474426,0.49265220761299133,0.4724639058113098,0.4713016450405121,0.4855147898197174,0.4713016450405121,0.4449999928474426,0.5,0.4449999928474426,0.4713016450405121,0.4855147898197174,0.4713016450405121,0.4724639058113098,0.49265220761299133,0.4449999928474426,0.4449999928474426,0.49265220761299133,0.4724639058113098,0.4449999928474426,0.4724639058113098,0.49265220761299133,0.4713016450405121,0.4713016450405121,0.4855147898197174,0.4449999928474426,0.49265220761299133,0.4724639058113098,0.4713016450405121,0.4713016450405121,0.4855147898197174,0.4713016450405121,0.4855147898197174,0.4713016450405121,0.4713016450405121,0.4713016450405121,0.4855147898197174,0.4855147898197174,0.4713016450405121,0.4713016450405121,0.4713016450405121,0.4855147898197174,0.4713016450405121,-0.4449999928474426,0.4449999928474426,-0.5,-0.4449999928474426,-0.4449999928474426,-0.5,-0.4724639058113098,-0.4449999928474426,-0.49265220761299133,-0.4449999928474426,0.4449999928474426,-0.5,-0.4724639058113098,-0.4449999928474426,-0.49265220761299133,-0.4724639058113098,0.4449999928474426,-0.49265220761299133,-0.4724639058113098,0.4449999928474426,-0.49265220761299133,-0.4724639058113098,-0.4449999928474426,-0.49265220761299133,-0.49265220761299133,-0.4449999928474426,-0.4724639058113098,-0.4724639058113098,0.4449999928474426,-0.49265220761299133,-0.49265220761299133,-0.4449999928474426,-0.4724639058113098,-0.49265220761299133,0.4449999928474426,-0.4724639058113098,-0.49265220761299133,0.4449999928474426,-0.4724639058113098,-0.49265220761299133,-0.4449999928474426,-0.4724639058113098,-0.5,-0.4449999928474426,-0.4449999928474426,-0.49265220761299133,0.4449999928474426,-0.4724639058113098,-0.5,-0.4449999928474426,-0.4449999928474426,-0.5,0.4449999928474426,-0.4449999928474426,-0.4449999928474426,-0.5,-0.4449999928474426,-0.4449999928474426,-0.5,0.4449999928474426,-0.4724639058113098,-0.49265220761299133,0.4449999928474426,-0.4449999928474426,-0.5,-0.4449999928474426,-0.4724639058113098,-0.49265220761299133,0.4449999928474426,-0.4724639058113098,-0.49265220761299133,-0.4449999928474426,-0.4724639058113098,-0.49265220761299133,-0.4449999928474426,-0.4724639058113098,-0.49265220761299133,0.4449999928474426,-0.49265220761299133,-0.4724639058113098,0.4449999928474426,-0.4724639058113098,-0.49265220761299133,-0.4449999928474426,-0.49265220761299133,-0.4724639058113098,0.4449999928474426,-0.49265220761299133,-0.4724639058113098,-0.4449999928474426,-0.49265220761299133,-0.4724639058113098,-0.4449999928474426,-0.49265220761299133,-0.4724639058113098,0.4449999928474426,-0.5,-0.4449999928474426,0.4449999928474426,-0.49265220761299133,-0.4724639058113098,-0.4449999928474426,-0.5,-0.4449999928474426,0.4449999928474426,-0.5,-0.4449999928474426,-0.4449999928474426,-0.4449999928474426,-0.4449999928474426,0.5,-0.4449999928474426,0.4449999928474426,0.5,-0.4724639058113098,0.4449999928474426,0.49265220761299133,-0.4449999928474426,-0.4449999928474426,0.5,-0.4724639058113098,0.4449999928474426,0.49265220761299133,-0.4724639058113098,-0.4449999928474426,0.49265220761299133,-0.4724639058113098,-0.4449999928474426,0.49265220761299133,-0.4724639058113098,0.4449999928474426,0.49265220761299133,-0.49265220761299133,0.4449999928474426,0.4724639058113098,-0.4724639058113098,-0.4449999928474426,0.49265220761299133,-0.49265220761299133,0.4449999928474426,0.4724639058113098,-0.49265220761299133,-0.4449999928474426,0.4724639058113098,-0.49265220761299133,-0.4449999928474426,0.4724639058113098,-0.49265220761299133,0.4449999928474426,0.4724639058113098,-0.5,0.4449999928474426,0.4449999928474426,-0.49265220761299133,-0.4449999928474426,0.4724639058113098,-0.5,0.4449999928474426,0.4449999928474426,-0.5,-0.4449999928474426,0.4449999928474426,-0.4449999928474426,0.5,0.4449999928474426,-0.4449999928474426,0.5,-0.4449999928474426,-0.4724639058113098,0.49265220761299133,-0.4449999928474426,-0.4449999928474426,0.5,0.4449999928474426,-0.4724639058113098,0.49265220761299133,-0.4449999928474426,-0.4724639058113098,0.49265220761299133,0.4449999928474426,-0.4724639058113098,0.49265220761299133,0.4449999928474426,-0.4724639058113098,0.49265220761299133,-0.4449999928474426,-0.49265220761299133,0.4724639058113098,-0.4449999928474426,-0.4724639058113098,0.49265220761299133,0.4449999928474426,-0.49265220761299133,0.4724639058113098,-0.4449999928474426,-0.49265220761299133,0.4724639058113098,0.4449999928474426,-0.49265220761299133,0.4724639058113098,0.4449999928474426,-0.49265220761299133,0.4724639058113098,-0.4449999928474426,-0.5,0.4449999928474426,-0.4449999928474426,-0.49265220761299133,0.4724639058113098,0.4449999928474426,-0.5,0.4449999928474426,-0.4449999928474426,-0.5,0.4449999928474426,0.4449999928474426,0.4449999928474426,0.4449999928474426,-0.5,-0.4449999928474426,0.4449999928474426,-0.5,-0.4449999928474426,0.4724639058113098,-0.49265220761299133,0.4449999928474426,0.4449999928474426,-0.5,-0.4449999928474426,0.4724639058113098,-0.49265220761299133,0.4449999928474426,0.4724639058113098,-0.49265220761299133,0.4449999928474426,0.4724639058113098,-0.49265220761299133,-0.4449999928474426,0.4724639058113098,-0.49265220761299133,-0.4449999928474426,0.49265220761299133,-0.4724639058113098,0.4449999928474426,0.4724639058113098,-0.49265220761299133,-0.4449999928474426,0.49265220761299133,-0.4724639058113098,0.4449999928474426,0.49265220761299133,-0.4724639058113098,0.4449999928474426,0.49265220761299133,-0.4724639058113098,-0.4449999928474426,0.49265220761299133,-0.4724639058113098,-0.4449999928474426,0.5,-0.4449999928474426,0.4449999928474426,0.49265220761299133,-0.4724639058113098,-0.4449999928474426,0.5,-0.4449999928474426,0.4449999928474426,0.5,-0.4449999928474426,-0.4449999928474426,0.4449999928474426,0.5,0.4449999928474426,0.4449999928474426,0.5,0.4449999928474426,0.4724639058113098,0.49265220761299133,-0.4449999928474426,0.4449999928474426,0.5,0.4449999928474426,0.4724639058113098,0.49265220761299133,-0.4449999928474426,0.4724639058113098,0.49265220761299133,-0.4449999928474426,0.4724639058113098,0.49265220761299133,0.4449999928474426,0.4724639058113098,0.49265220761299133,0.4449999928474426,0.49265220761299133,0.4724639058113098,-0.4449999928474426,0.4724639058113098,0.49265220761299133,0.4449999928474426,0.49265220761299133,0.4724639058113098,-0.4449999928474426,0.49265220761299133,0.4724639058113098,-0.4449999928474426,0.49265220761299133,0.4724639058113098,0.4449999928474426,0.49265220761299133,0.4724639058113098,0.4449999928474426,0.5,0.4449999928474426,-0.4449999928474426,0.49265220761299133,0.4724639058113098,0.4449999928474426,0.5,0.4449999928474426,-0.4449999928474426,0.5,0.4449999928474426,0.5,0.4449999928474426,0.4449999928474426,0.5,0.4449999928474426,-0.4449999928474426,0.49265220761299133,0.4724639058113098,-0.4449999928474426,0.5,0.4449999928474426,0.4449999928474426,0.49265220761299133,0.4724639058113098,-0.4449999928474426,0.49265220761299133,0.4724639058113098,0.4449999928474426,0.49265220761299133,0.4724639058113098,0.4449999928474426,0.49265220761299133,0.4724639058113098,-0.4449999928474426,0.4724639058113098,0.49265220761299133,-0.4449999928474426,0.49265220761299133,0.4724639058113098,0.4449999928474426,0.4724639058113098,0.49265220761299133,-0.4449999928474426,0.4724639058113098,0.49265220761299133,0.4449999928474426,0.4724639058113098,0.49265220761299133,0.4449999928474426,0.4724639058113098,0.49265220761299133,-0.4449999928474426,0.4449999928474426,0.5,-0.4449999928474426,0.4724639058113098,0.49265220761299133,0.4449999928474426,0.4449999928474426,0.5,-0.4449999928474426,0.4449999928474426,0.5,0.4449999928474426,0.4449999928474426,-0.4449999928474426,-0.5,0.4449999928474426,0.4449999928474426,-0.5,0.4724639058113098,0.4449999928474426,-0.49265220761299133,0.4449999928474426,-0.4449999928474426,-0.5,0.4724639058113098,0.4449999928474426,-0.49265220761299133,0.4724639058113098,-0.4449999928474426,-0.49265220761299133,0.4724639058113098,-0.4449999928474426,-0.49265220761299133,0.4724639058113098,0.4449999928474426,-0.49265220761299133,0.49265220761299133,0.4449999928474426,-0.4724639058113098,0.4724639058113098,-0.4449999928474426,-0.49265220761299133,0.49265220761299133,0.4449999928474426,-0.4724639058113098,0.49265220761299133,-0.4449999928474426,-0.4724639058113098,0.49265220761299133,-0.4449999928474426,-0.4724639058113098,0.49265220761299133,0.4449999928474426,-0.4724639058113098,0.5,0.4449999928474426,-0.4449999928474426,0.49265220761299133,-0.4449999928474426,-0.4724639058113098,0.5,0.4449999928474426,-0.4449999928474426,0.5,-0.4449999928474426,-0.4449999928474426,0.4449999928474426,0.4449999928474426,0.5,0.4449999928474426,-0.4449999928474426,0.5,0.4724639058113098,-0.4449999928474426,0.49265220761299133,0.4449999928474426,0.4449999928474426,0.5,0.4724639058113098,-0.4449999928474426,0.49265220761299133,0.4724639058113098,0.4449999928474426,0.49265220761299133,0.4724639058113098,0.4449999928474426,0.49265220761299133,0.4724639058113098,-0.4449999928474426,0.49265220761299133,0.49265220761299133,-0.4449999928474426,0.4724639058113098,0.4724639058113098,0.4449999928474426,0.49265220761299133,0.49265220761299133,-0.4449999928474426,0.4724639058113098,0.49265220761299133,0.4449999928474426,0.4724639058113098,0.49265220761299133,0.4449999928474426,0.4724639058113098,0.49265220761299133,-0.4449999928474426,0.4724639058113098,0.5,-0.4449999928474426,0.4449999928474426,0.49265220761299133,0.4449999928474426,0.4724639058113098,0.5,-0.4449999928474426,0.4449999928474426,0.5,0.4449999928474426,0.4449999928474426,0.4449999928474426,-0.5,0.4449999928474426,0.4449999928474426,-0.5,-0.4449999928474426,0.4724639058113098,-0.49265220761299133,-0.4449999928474426,0.4449999928474426,-0.5,0.4449999928474426,0.4724639058113098,-0.49265220761299133,-0.4449999928474426,0.4724639058113098,-0.49265220761299133,0.4449999928474426,0.4724639058113098,-0.49265220761299133,0.4449999928474426,0.4724639058113098,-0.49265220761299133,-0.4449999928474426,0.49265220761299133,-0.4724639058113098,-0.4449999928474426,0.4724639058113098,-0.49265220761299133,0.4449999928474426,0.49265220761299133,-0.4724639058113098,-0.4449999928474426,0.49265220761299133,-0.4724639058113098,0.4449999928474426,0.49265220761299133,-0.4724639058113098,0.4449999928474426,0.49265220761299133,-0.4724639058113098,-0.4449999928474426,0.5,-0.4449999928474426,-0.4449999928474426,0.49265220761299133,-0.4724639058113098,0.4449999928474426,0.5,-0.4449999928474426,-0.4449999928474426,0.5,-0.4449999928474426,0.4449999928474426,-0.4449999928474426,-0.4449999928474426,-0.5,0.4449999928474426,-0.4449999928474426,-0.5,0.4449999928474426,-0.4724639058113098,-0.49265220761299133,-0.4449999928474426,-0.4449999928474426,-0.5,0.4449999928474426,-0.4724639058113098,-0.49265220761299133,-0.4449999928474426,-0.4724639058113098,-0.49265220761299133,-0.4449999928474426,-0.4724639058113098,-0.49265220761299133,0.4449999928474426,-0.4724639058113098,-0.49265220761299133,0.4449999928474426,-0.49265220761299133,-0.4724639058113098,-0.4449999928474426,-0.4724639058113098,-0.49265220761299133,0.4449999928474426,-0.49265220761299133,-0.4724639058113098,-0.4449999928474426,-0.49265220761299133,-0.4724639058113098,-0.4449999928474426,-0.49265220761299133,-0.4724639058113098,0.4449999928474426,-0.49265220761299133,-0.4724639058113098,0.4449999928474426,-0.5,-0.4449999928474426,-0.4449999928474426,-0.49265220761299133,-0.4724639058113098,0.4449999928474426,-0.5,-0.4449999928474426,-0.4449999928474426,-0.5,-0.4449999928474426,0.4449999928474426,-0.4449999928474426,0.5,-0.4449999928474426,-0.4449999928474426,0.5,-0.4449999928474426,-0.4724639058113098,0.49265220761299133,0.4449999928474426,-0.4449999928474426,0.5,-0.4449999928474426,-0.4724639058113098,0.49265220761299133,0.4449999928474426,-0.4724639058113098,0.49265220761299133,0.4449999928474426,-0.4724639058113098,0.49265220761299133,-0.4449999928474426,-0.4724639058113098,0.49265220761299133,-0.4449999928474426,-0.49265220761299133,0.4724639058113098,0.4449999928474426,-0.4724639058113098,0.49265220761299133,-0.4449999928474426,-0.49265220761299133,0.4724639058113098,0.4449999928474426,-0.49265220761299133,0.4724639058113098,0.4449999928474426,-0.49265220761299133,0.4724639058113098,-0.4449999928474426,-0.49265220761299133,0.4724639058113098,-0.4449999928474426,-0.5,0.4449999928474426,0.4449999928474426,-0.49265220761299133,0.4724639058113098,-0.4449999928474426,-0.5,0.4449999928474426,0.4449999928474426,-0.5,0.4449999928474426,-0.4449999928474426,0.4449999928474426,-0.5,0.4449999928474426,0.4449999928474426,-0.5,0.4449999928474426,-0.4449999928474426,-0.5,-0.4449999928474426,0.4449999928474426,-0.5,0.4449999928474426,-0.4449999928474426,-0.5,-0.4449999928474426,-0.4449999928474426,-0.5,-0.5,-0.4449999928474426,-0.4449999928474426,-0.5,-0.4449999928474426,0.4449999928474426,-0.5,0.4449999928474426,0.4449999928474426,-0.5,-0.4449999928474426,-0.4449999928474426,-0.5,0.4449999928474426,0.4449999928474426,-0.5,0.4449999928474426,-0.4449999928474426,0.4449999928474426,-0.5,-0.4449999928474426,0.4449999928474426,-0.5,0.4449999928474426,-0.4449999928474426,-0.5,0.4449999928474426,0.4449999928474426,-0.5,-0.4449999928474426,-0.4449999928474426,-0.5,0.4449999928474426,-0.4449999928474426,-0.5,-0.4449999928474426,0.4449999928474426,0.4449999928474426,0.5,-0.4449999928474426,0.4449999928474426,0.5,-0.4449999928474426,-0.4449999928474426,0.5,0.4449999928474426,0.4449999928474426,0.5,-0.4449999928474426,-0.4449999928474426,0.5,0.4449999928474426,-0.4449999928474426,0.5,-0.4449999928474426,0.5,-0.4449999928474426,-0.4449999928474426,0.5,0.4449999928474426,0.4449999928474426,0.5,0.4449999928474426,-0.4449999928474426,0.5,-0.4449999928474426,0.4449999928474426,0.5,0.4449999928474426,0.4449999928474426,0.5,-0.4449999928474426,0.5,0.4449999928474426,-0.4449999928474426,0.5,0.4449999928474426,0.4449999928474426,0.5,-0.4449999928474426,0.4449999928474426,0.5,0.4449999928474426,-0.4449999928474426,0.5,-0.4449999928474426,0.4449999928474426,0.5,-0.4449999928474426,-0.4449999928474426],3));g.setAttribute('normal',new T.Float32BufferAttribute([-0.26387259364128113,-0.24929317831993103,-0.9317854642868042,-0.26387259364128113,-0.24929317831993103,-0.9317854642868042,-0.26387259364128113,-0.24929317831993103,-0.9317854642868042,-0.24929319322109222,-0.26387259364128113,-0.9317854642868042,-0.24929319322109222,-0.26387259364128113,-0.9317854642868042,-0.24929319322109222,-0.26387259364128113,-0.9317854642868042,-0.21777719259262085,-0.69013512134552,-0.69013512134552,-0.21777719259262085,-0.69013512134552,-0.69013512134552,-0.21777719259262085,-0.69013512134552,-0.69013512134552,-0.21777717769145966,-0.6901351809501648,-0.6901351809501648,-0.21777717769145966,-0.6901351809501648,-0.6901351809501648,-0.21777717769145966,-0.6901351809501648,-0.6901351809501648,-0.24929317831993103,-0.9317854642868042,-0.26387259364128113,-0.24929317831993103,-0.9317854642868042,-0.26387259364128113,-0.24929317831993103,-0.9317854642868042,-0.26387259364128113,-0.26387259364128113,-0.9317854642868042,-0.24929319322109222,-0.26387259364128113,-0.9317854642868042,-0.24929319322109222,-0.26387259364128113,-0.9317854642868042,-0.24929319322109222,-0.69013512134552,-0.69013512134552,-0.21777719259262085,-0.69013512134552,-0.69013512134552,-0.21777719259262085,-0.69013512134552,-0.69013512134552,-0.21777719259262085,-0.6901351809501648,-0.6901351809501648,-0.21777717769145966,-0.6901351809501648,-0.6901351809501648,-0.21777717769145966,-0.6901351809501648,-0.6901351809501648,-0.21777717769145966,-0.9317854642868042,-0.26387259364128113,-0.24929317831993103,-0.9317854642868042,-0.26387259364128113,-0.24929317831993103,-0.9317854642868042,-0.26387259364128113,-0.24929317831993103,-0.9317854642868042,-0.24929319322109222,-0.26387259364128113,-0.9317854642868042,-0.24929319322109222,-0.26387259364128113,-0.9317854642868042,-0.24929319322109222,-0.26387259364128113,-0.69013512134552,-0.21777719259262085,-0.69013512134552,-0.69013512134552,-0.21777719259262085,-0.69013512134552,-0.69013512134552,-0.21777719259262085,-0.69013512134552,-0.6901351809501648,-0.21777717769145966,-0.6901351809501648,-0.6901351809501648,-0.21777717769145966,-0.6901351809501648,-0.6901351809501648,-0.21777717769145966,-0.6901351809501648,-0.5773503184318542,-0.5773503184318542,-0.5773503184318542,-0.5773503184318542,-0.5773503184318542,-0.5773503184318542,-0.5773503184318542,-0.5773503184318542,-0.5773503184318542,-0.26387259364128113,-0.9317854642868042,0.24929317831993103,-0.26387259364128113,-0.9317854642868042,0.24929317831993103,-0.26387259364128113,-0.9317854642868042,0.24929317831993103,-0.24929319322109222,-0.9317854642868042,0.26387259364128113,-0.24929319322109222,-0.9317854642868042,0.26387259364128113,-0.24929319322109222,-0.9317854642868042,0.26387259364128113,-0.21777719259262085,-0.69013512134552,0.69013512134552,-0.21777719259262085,-0.69013512134552,0.69013512134552,-0.21777719259262085,-0.69013512134552,0.69013512134552,-0.21777717769145966,-0.6901351809501648,0.6901351809501648,-0.21777717769145966,-0.6901351809501648,0.6901351809501648,-0.21777717769145966,-0.6901351809501648,0.6901351809501648,-0.24929317831993103,-0.26387259364128113,0.9317854642868042,-0.24929317831993103,-0.26387259364128113,0.9317854642868042,-0.24929317831993103,-0.26387259364128113,0.9317854642868042,-0.26387259364128113,-0.24929319322109222,0.9317854642868042,-0.26387259364128113,-0.24929319322109222,0.9317854642868042,-0.26387259364128113,-0.24929319322109222,0.9317854642868042,-0.69013512134552,-0.21777719259262085,0.69013512134552,-0.69013512134552,-0.21777719259262085,0.69013512134552,-0.69013512134552,-0.21777719259262085,0.69013512134552,-0.6901351809501648,-0.21777717769145966,0.6901351809501648,-0.6901351809501648,-0.21777717769145966,0.6901351809501648,-0.6901351809501648,-0.21777717769145966,0.6901351809501648,-0.9317854642868042,-0.24929317831993103,0.26387259364128113,-0.9317854642868042,-0.24929317831993103,0.26387259364128113,-0.9317854642868042,-0.24929317831993103,0.26387259364128113,-0.9317854642868042,-0.26387259364128113,0.24929319322109222,-0.9317854642868042,-0.26387259364128113,0.24929319322109222,-0.9317854642868042,-0.26387259364128113,0.24929319322109222,-0.69013512134552,-0.69013512134552,0.21777719259262085,-0.69013512134552,-0.69013512134552,0.21777719259262085,-0.69013512134552,-0.69013512134552,0.21777719259262085,-0.6901351809501648,-0.6901351809501648,0.21777717769145966,-0.6901351809501648,-0.6901351809501648,0.21777717769145966,-0.6901351809501648,-0.6901351809501648,0.21777717769145966,-0.5773503184318542,-0.5773503184318542,0.5773503184318542,-0.5773503184318542,-0.5773503184318542,0.5773503184318542,-0.5773503184318542,-0.5773503184318542,0.5773503184318542,-0.24929317831993103,0.26387259364128113,-0.9317854642868042,-0.24929317831993103,0.26387259364128113,-0.9317854642868042,-0.24929317831993103,0.26387259364128113,-0.9317854642868042,-0.26387259364128113,0.24929319322109222,-0.9317854642868042,-0.26387259364128113,0.24929319322109222,-0.9317854642868042,-0.26387259364128113,0.24929319322109222,-0.9317854642868042,-0.69013512134552,0.21777719259262085,-0.69013512134552,-0.69013512134552,0.21777719259262085,-0.69013512134552,-0.69013512134552,0.21777719259262085,-0.69013512134552,-0.6901351809501648,0.21777717769145966,-0.6901351809501648,-0.6901351809501648,0.21777717769145966,-0.6901351809501648,-0.6901351809501648,0.21777717769145966,-0.6901351809501648,-0.9317854642868042,0.24929317831993103,-0.26387259364128113,-0.9317854642868042,0.24929317831993103,-0.26387259364128113,-0.9317854642868042,0.24929317831993103,-0.26387259364128113,-0.9317854642868042,0.26387259364128113,-0.24929319322109222,-0.9317854642868042,0.26387259364128113,-0.24929319322109222,-0.9317854642868042,0.26387259364128113,-0.24929319322109222,-0.69013512134552,0.69013512134552,-0.21777719259262085,-0.69013512134552,0.69013512134552,-0.21777719259262085,-0.69013512134552,0.69013512134552,-0.21777719259262085,-0.6901351809501648,0.6901351809501648,-0.21777717769145966,-0.6901351809501648,0.6901351809501648,-0.21777717769145966,-0.6901351809501648,0.6901351809501648,-0.21777717769145966,-0.26387259364128113,0.9317854642868042,-0.24929317831993103,-0.26387259364128113,0.9317854642868042,-0.24929317831993103,-0.26387259364128113,0.9317854642868042,-0.24929317831993103,-0.24929319322109222,0.9317854642868042,-0.26387259364128113,-0.24929319322109222,0.9317854642868042,-0.26387259364128113,-0.24929319322109222,0.9317854642868042,-0.26387259364128113,-0.21777719259262085,0.69013512134552,-0.69013512134552,-0.21777719259262085,0.69013512134552,-0.69013512134552,-0.21777719259262085,0.69013512134552,-0.69013512134552,-0.21777717769145966,0.6901351809501648,-0.6901351809501648,-0.21777717769145966,0.6901351809501648,-0.6901351809501648,-0.21777717769145966,0.6901351809501648,-0.6901351809501648,-0.5773503184318542,0.5773503184318542,-0.5773503184318542,-0.5773503184318542,0.5773503184318542,-0.5773503184318542,-0.5773503184318542,0.5773503184318542,-0.5773503184318542,-0.26387259364128113,0.24929317831993103,0.9317854642868042,-0.26387259364128113,0.24929317831993103,0.9317854642868042,-0.26387259364128113,0.24929317831993103,0.9317854642868042,-0.24929319322109222,0.26387259364128113,0.9317854642868042,-0.24929319322109222,0.26387259364128113,0.9317854642868042,-0.24929319322109222,0.26387259364128113,0.9317854642868042,-0.21777719259262085,0.69013512134552,0.69013512134552,-0.21777719259262085,0.69013512134552,0.69013512134552,-0.21777719259262085,0.69013512134552,0.69013512134552,-0.21777717769145966,0.6901351809501648,0.6901351809501648,-0.21777717769145966,0.6901351809501648,0.6901351809501648,-0.21777717769145966,0.6901351809501648,0.6901351809501648,-0.24929317831993103,0.9317854642868042,0.26387259364128113,-0.24929317831993103,0.9317854642868042,0.26387259364128113,-0.24929317831993103,0.9317854642868042,0.26387259364128113,-0.26387259364128113,0.9317854642868042,0.24929319322109222,-0.26387259364128113,0.9317854642868042,0.24929319322109222,-0.26387259364128113,0.9317854642868042,0.24929319322109222,-0.69013512134552,0.69013512134552,0.21777719259262085,-0.69013512134552,0.69013512134552,0.21777719259262085,-0.69013512134552,0.69013512134552,0.21777719259262085,-0.6901351809501648,0.6901351809501648,0.21777717769145966,-0.6901351809501648,0.6901351809501648,0.21777717769145966,-0.6901351809501648,0.6901351809501648,0.21777717769145966,-0.9317854642868042,0.26387259364128113,0.24929317831993103,-0.9317854642868042,0.26387259364128113,0.24929317831993103,-0.9317854642868042,0.26387259364128113,0.24929317831993103,-0.9317854642868042,0.24929319322109222,0.26387259364128113,-0.9317854642868042,0.24929319322109222,0.26387259364128113,-0.9317854642868042,0.24929319322109222,0.26387259364128113,-0.69013512134552,0.21777719259262085,0.69013512134552,-0.69013512134552,0.21777719259262085,0.69013512134552,-0.69013512134552,0.21777719259262085,0.69013512134552,-0.6901351809501648,0.21777717769145966,0.6901351809501648,-0.6901351809501648,0.21777717769145966,0.6901351809501648,-0.6901351809501648,0.21777717769145966,0.6901351809501648,-0.5773503184318542,0.5773503184318542,0.5773503184318542,-0.5773503184318542,0.5773503184318542,0.5773503184318542,-0.5773503184318542,0.5773503184318542,0.5773503184318542,0.24929317831993103,-0.26387259364128113,-0.9317854642868042,0.24929317831993103,-0.26387259364128113,-0.9317854642868042,0.24929317831993103,-0.26387259364128113,-0.9317854642868042,0.26387259364128113,-0.24929319322109222,-0.9317854642868042,0.26387259364128113,-0.24929319322109222,-0.9317854642868042,0.26387259364128113,-0.24929319322109222,-0.9317854642868042,0.69013512134552,-0.21777719259262085,-0.69013512134552,0.69013512134552,-0.21777719259262085,-0.69013512134552,0.69013512134552,-0.21777719259262085,-0.69013512134552,0.6901351809501648,-0.21777717769145966,-0.6901351809501648,0.6901351809501648,-0.21777717769145966,-0.6901351809501648,0.6901351809501648,-0.21777717769145966,-0.6901351809501648,0.9317854642868042,-0.24929317831993103,-0.26387259364128113,0.9317854642868042,-0.24929317831993103,-0.26387259364128113,0.9317854642868042,-0.24929317831993103,-0.26387259364128113,0.9317854642868042,-0.26387259364128113,-0.24929319322109222,0.9317854642868042,-0.26387259364128113,-0.24929319322109222,0.9317854642868042,-0.26387259364128113,-0.24929319322109222,0.69013512134552,-0.69013512134552,-0.21777719259262085,0.69013512134552,-0.69013512134552,-0.21777719259262085,0.69013512134552,-0.69013512134552,-0.21777719259262085,0.6901351809501648,-0.6901351809501648,-0.21777717769145966,0.6901351809501648,-0.6901351809501648,-0.21777717769145966,0.6901351809501648,-0.6901351809501648,-0.21777717769145966,0.26387259364128113,-0.9317854642868042,-0.24929317831993103,0.26387259364128113,-0.9317854642868042,-0.24929317831993103,0.26387259364128113,-0.9317854642868042,-0.24929317831993103,0.24929319322109222,-0.9317854642868042,-0.26387259364128113,0.24929319322109222,-0.9317854642868042,-0.26387259364128113,0.24929319322109222,-0.9317854642868042,-0.26387259364128113,0.21777719259262085,-0.69013512134552,-0.69013512134552,0.21777719259262085,-0.69013512134552,-0.69013512134552,0.21777719259262085,-0.69013512134552,-0.69013512134552,0.21777717769145966,-0.6901351809501648,-0.6901351809501648,0.21777717769145966,-0.6901351809501648,-0.6901351809501648,0.21777717769145966,-0.6901351809501648,-0.6901351809501648,0.5773503184318542,-0.5773503184318542,-0.5773503184318542,0.5773503184318542,-0.5773503184318542,-0.5773503184318542,0.5773503184318542,-0.5773503184318542,-0.5773503184318542,0.26387259364128113,-0.24929317831993103,0.9317854642868042,0.26387259364128113,-0.24929317831993103,0.9317854642868042,0.26387259364128113,-0.24929317831993103,0.9317854642868042,0.24929319322109222,-0.26387259364128113,0.9317854642868042,0.24929319322109222,-0.26387259364128113,0.9317854642868042,0.24929319322109222,-0.26387259364128113,0.9317854642868042,0.21777719259262085,-0.69013512134552,0.69013512134552,0.21777719259262085,-0.69013512134552,0.69013512134552,0.21777719259262085,-0.69013512134552,0.69013512134552,0.21777717769145966,-0.6901351809501648,0.6901351809501648,0.21777717769145966,-0.6901351809501648,0.6901351809501648,0.21777717769145966,-0.6901351809501648,0.6901351809501648,0.24929317831993103,-0.9317854642868042,0.26387259364128113,0.24929317831993103,-0.9317854642868042,0.26387259364128113,0.24929317831993103,-0.9317854642868042,0.26387259364128113,0.26387259364128113,-0.9317854642868042,0.24929319322109222,0.26387259364128113,-0.9317854642868042,0.24929319322109222,0.26387259364128113,-0.9317854642868042,0.24929319322109222,0.69013512134552,-0.69013512134552,0.21777719259262085,0.69013512134552,-0.69013512134552,0.21777719259262085,0.69013512134552,-0.69013512134552,0.21777719259262085,0.6901351809501648,-0.6901351809501648,0.21777717769145966,0.6901351809501648,-0.6901351809501648,0.21777717769145966,0.6901351809501648,-0.6901351809501648,0.21777717769145966,0.9317854642868042,-0.26387259364128113,0.24929317831993103,0.9317854642868042,-0.26387259364128113,0.24929317831993103,0.9317854642868042,-0.26387259364128113,0.24929317831993103,0.9317854642868042,-0.24929319322109222,0.26387259364128113,0.9317854642868042,-0.24929319322109222,0.26387259364128113,0.9317854642868042,-0.24929319322109222,0.26387259364128113,0.69013512134552,-0.21777719259262085,0.69013512134552,0.69013512134552,-0.21777719259262085,0.69013512134552,0.69013512134552,-0.21777719259262085,0.69013512134552,0.6901351809501648,-0.21777717769145966,0.6901351809501648,0.6901351809501648,-0.21777717769145966,0.6901351809501648,0.6901351809501648,-0.21777717769145966,0.6901351809501648,0.5773503184318542,-0.5773503184318542,0.5773503184318542,0.5773503184318542,-0.5773503184318542,0.5773503184318542,0.5773503184318542,-0.5773503184318542,0.5773503184318542,0.26387259364128113,0.24929317831993103,-0.9317854642868042,0.26387259364128113,0.24929317831993103,-0.9317854642868042,0.26387259364128113,0.24929317831993103,-0.9317854642868042,0.24929319322109222,0.26387259364128113,-0.9317854642868042,0.24929319322109222,0.26387259364128113,-0.9317854642868042,0.24929319322109222,0.26387259364128113,-0.9317854642868042,0.21777719259262085,0.69013512134552,-0.69013512134552,0.21777719259262085,0.69013512134552,-0.69013512134552,0.21777719259262085,0.69013512134552,-0.69013512134552,0.21777717769145966,0.6901351809501648,-0.6901351809501648,0.21777717769145966,0.6901351809501648,-0.6901351809501648,0.21777717769145966,0.6901351809501648,-0.6901351809501648,0.24929317831993103,0.9317854642868042,-0.26387259364128113,0.24929317831993103,0.9317854642868042,-0.26387259364128113,0.24929317831993103,0.9317854642868042,-0.26387259364128113,0.26387259364128113,0.9317854642868042,-0.24929319322109222,0.26387259364128113,0.9317854642868042,-0.24929319322109222,0.26387259364128113,0.9317854642868042,-0.24929319322109222,0.69013512134552,0.69013512134552,-0.21777719259262085,0.69013512134552,0.69013512134552,-0.21777719259262085,0.69013512134552,0.69013512134552,-0.21777719259262085,0.6901351809501648,0.6901351809501648,-0.21777717769145966,0.6901351809501648,0.6901351809501648,-0.21777717769145966,0.6901351809501648,0.6901351809501648,-0.21777717769145966,0.9317854642868042,0.26387259364128113,-0.24929317831993103,0.9317854642868042,0.26387259364128113,-0.24929317831993103,0.9317854642868042,0.26387259364128113,-0.24929317831993103,0.9317854642868042,0.24929319322109222,-0.26387259364128113,0.9317854642868042,0.24929319322109222,-0.26387259364128113,0.9317854642868042,0.24929319322109222,-0.26387259364128113,0.69013512134552,0.21777719259262085,-0.69013512134552,0.69013512134552,0.21777719259262085,-0.69013512134552,0.69013512134552,0.21777719259262085,-0.69013512134552,0.6901351809501648,0.21777717769145966,-0.6901351809501648,0.6901351809501648,0.21777717769145966,-0.6901351809501648,0.6901351809501648,0.21777717769145966,-0.6901351809501648,0.5773503184318542,0.5773503184318542,-0.5773503184318542,0.5773503184318542,0.5773503184318542,-0.5773503184318542,0.5773503184318542,0.5773503184318542,-0.5773503184318542,0.24929317831993103,0.26387259364128113,0.9317854642868042,0.24929317831993103,0.26387259364128113,0.9317854642868042,0.24929317831993103,0.26387259364128113,0.9317854642868042,0.26387259364128113,0.24929319322109222,0.9317854642868042,0.26387259364128113,0.24929319322109222,0.9317854642868042,0.26387259364128113,0.24929319322109222,0.9317854642868042,0.69013512134552,0.21777719259262085,0.69013512134552,0.69013512134552,0.21777719259262085,0.69013512134552,0.69013512134552,0.21777719259262085,0.69013512134552,0.6901351809501648,0.21777717769145966,0.6901351809501648,0.6901351809501648,0.21777717769145966,0.6901351809501648,0.6901351809501648,0.21777717769145966,0.6901351809501648,0.9317854642868042,0.24929317831993103,0.26387259364128113,0.9317854642868042,0.24929317831993103,0.26387259364128113,0.9317854642868042,0.24929317831993103,0.26387259364128113,0.9317854642868042,0.26387259364128113,0.24929319322109222,0.9317854642868042,0.26387259364128113,0.24929319322109222,0.9317854642868042,0.26387259364128113,0.24929319322109222,0.69013512134552,0.69013512134552,0.21777719259262085,0.69013512134552,0.69013512134552,0.21777719259262085,0.69013512134552,0.69013512134552,0.21777719259262085,0.6901351809501648,0.6901351809501648,0.21777717769145966,0.6901351809501648,0.6901351809501648,0.21777717769145966,0.6901351809501648,0.6901351809501648,0.21777717769145966,0.26387259364128113,0.9317854642868042,0.24929317831993103,0.26387259364128113,0.9317854642868042,0.24929317831993103,0.26387259364128113,0.9317854642868042,0.24929317831993103,0.24929319322109222,0.9317854642868042,0.26387259364128113,0.24929319322109222,0.9317854642868042,0.26387259364128113,0.24929319322109222,0.9317854642868042,0.26387259364128113,0.21777719259262085,0.69013512134552,0.69013512134552,0.21777719259262085,0.69013512134552,0.69013512134552,0.21777719259262085,0.69013512134552,0.69013512134552,0.21777717769145966,0.6901351809501648,0.6901351809501648,0.21777717769145966,0.6901351809501648,0.6901351809501648,0.21777717769145966,0.6901351809501648,0.6901351809501648,0.5773503184318542,0.5773503184318542,0.5773503184318542,0.5773503184318542,0.5773503184318542,0.5773503184318542,0.5773503184318542,0.5773503184318542,0.5773503184318542,-0.2584533989429474,0,-0.9660236835479736,-0.2584533989429474,0,-0.9660236835479736,-0.2584533989429474,0,-0.9660236835479736,-0.2584533989429474,0,-0.9660236835479736,-0.2584533989429474,0,-0.9660236835479736,-0.2584533989429474,0,-0.9660236835479736,-0.7071067690849304,0,-0.7071067690849304,-0.7071067690849304,0,-0.7071067690849304,-0.7071067690849304,0,-0.7071067690849304,-0.7071067690849304,0,-0.7071067690849304,-0.7071067690849304,0,-0.7071067690849304,-0.7071067690849304,0,-0.7071067690849304,-0.9660236835479736,0,-0.2584533989429474,-0.9660236835479736,0,-0.2584533989429474,-0.9660236835479736,0,-0.2584533989429474,-0.9660236835479736,0,-0.2584533989429474,-0.9660236835479736,0,-0.2584533989429474,-0.9660236835479736,0,-0.2584533989429474,-0.2584533989429474,-0.9660236835479736,0,-0.2584533989429474,-0.9660236835479736,0,-0.2584533989429474,-0.9660236835479736,0,-0.2584533989429474,-0.9660236835479736,0,-0.2584533989429474,-0.9660236835479736,0,-0.2584533989429474,-0.9660236835479736,0,-0.7071067690849304,-0.7071067690849304,0,-0.7071067690849304,-0.7071067690849304,0,-0.7071067690849304,-0.7071067690849304,0,-0.7071067690849304,-0.7071067690849304,0,-0.7071067690849304,-0.7071067690849304,0,-0.7071067690849304,-0.7071067690849304,0,-0.9660236835479736,-0.2584533989429474,0,-0.9660236835479736,-0.2584533989429474,0,-0.9660236835479736,-0.2584533989429474,0,-0.9660236835479736,-0.2584533989429474,0,-0.9660236835479736,-0.2584533989429474,0,-0.9660236835479736,-0.2584533989429474,0,-0.2584533989429474,0,0.9660236835479736,-0.2584533989429474,0,0.9660236835479736,-0.2584533989429474,0,0.9660236835479736,-0.2584533989429474,0,0.9660236835479736,-0.2584533989429474,0,0.9660236835479736,-0.2584533989429474,0,0.9660236835479736,-0.7071067690849304,0,0.7071067690849304,-0.7071067690849304,0,0.7071067690849304,-0.7071067690849304,0,0.7071067690849304,-0.7071067690849304,0,0.7071067690849304,-0.7071067690849304,0,0.7071067690849304,-0.7071067690849304,0,0.7071067690849304,-0.9660236835479736,0,0.2584533989429474,-0.9660236835479736,0,0.2584533989429474,-0.9660236835479736,0,0.2584533989429474,-0.9660236835479736,0,0.2584533989429474,-0.9660236835479736,0,0.2584533989429474,-0.9660236835479736,0,0.2584533989429474,-0.2584533989429474,0.9660236835479736,0,-0.2584533989429474,0.9660236835479736,0,-0.2584533989429474,0.9660236835479736,0,-0.2584533989429474,0.9660236835479736,0,-0.2584533989429474,0.9660236835479736,0,-0.2584533989429474,0.9660236835479736,0,-0.7071067690849304,0.7071067690849304,0,-0.7071067690849304,0.7071067690849304,0,-0.7071067690849304,0.7071067690849304,0,-0.7071067690849304,0.7071067690849304,0,-0.7071067690849304,0.7071067690849304,0,-0.7071067690849304,0.7071067690849304,0,-0.9660236835479736,0.2584533989429474,0,-0.9660236835479736,0.2584533989429474,0,-0.9660236835479736,0.2584533989429474,0,-0.9660236835479736,0.2584533989429474,0,-0.9660236835479736,0.2584533989429474,0,-0.9660236835479736,0.2584533989429474,0,0,0.2584533989429474,-0.9660236835479736,0,0.2584533989429474,-0.9660236835479736,0,0.2584533989429474,-0.9660236835479736,0,0.2584533989429474,-0.9660236835479736,0,0.2584533989429474,-0.9660236835479736,0,0.2584533989429474,-0.9660236835479736,0,0.7071067690849304,-0.7071067690849304,0,0.7071067690849304,-0.7071067690849304,0,0.7071067690849304,-0.7071067690849304,0,0.7071067690849304,-0.7071067690849304,0,0.7071067690849304,-0.7071067690849304,0,0.7071067690849304,-0.7071067690849304,0,0.9660236835479736,-0.2584533989429474,0,0.9660236835479736,-0.2584533989429474,0,0.9660236835479736,-0.2584533989429474,0,0.9660236835479736,-0.2584533989429474,0,0.9660236835479736,-0.2584533989429474,0,0.9660236835479736,-0.2584533989429474,0,0.2584533989429474,0.9660236835479736,0,0.2584533989429474,0.9660236835479736,0,0.2584533989429474,0.9660236835479736,0,0.2584533989429474,0.9660236835479736,0,0.2584533989429474,0.9660236835479736,0,0.2584533989429474,0.9660236835479736,0,0.7071067690849304,0.7071067690849304,0,0.7071067690849304,0.7071067690849304,0,0.7071067690849304,0.7071067690849304,0,0.7071067690849304,0.7071067690849304,0,0.7071067690849304,0.7071067690849304,0,0.7071067690849304,0.7071067690849304,0,0.9660236835479736,0.2584533989429474,0,0.9660236835479736,0.2584533989429474,0,0.9660236835479736,0.2584533989429474,0,0.9660236835479736,0.2584533989429474,0,0.9660236835479736,0.2584533989429474,0,0.9660236835479736,0.2584533989429474,0.9660236835479736,0.2584533989429474,0,0.9660236835479736,0.2584533989429474,0,0.9660236835479736,0.2584533989429474,0,0.9660236835479736,0.2584533989429474,0,0.9660236835479736,0.2584533989429474,0,0.9660236835479736,0.2584533989429474,0,0.7071067690849304,0.7071067690849304,0,0.7071067690849304,0.7071067690849304,0,0.7071067690849304,0.7071067690849304,0,0.7071067690849304,0.7071067690849304,0,0.7071067690849304,0.7071067690849304,0,0.7071067690849304,0.7071067690849304,0,0.2584533989429474,0.9660236835479736,0,0.2584533989429474,0.9660236835479736,0,0.2584533989429474,0.9660236835479736,0,0.2584533989429474,0.9660236835479736,0,0.2584533989429474,0.9660236835479736,0,0.2584533989429474,0.9660236835479736,0,0.2584533989429474,0,-0.9660236835479736,0.2584533989429474,0,-0.9660236835479736,0.2584533989429474,0,-0.9660236835479736,0.2584533989429474,0,-0.9660236835479736,0.2584533989429474,0,-0.9660236835479736,0.2584533989429474,0,-0.9660236835479736,0.7071067690849304,0,-0.7071067690849304,0.7071067690849304,0,-0.7071067690849304,0.7071067690849304,0,-0.7071067690849304,0.7071067690849304,0,-0.7071067690849304,0.7071067690849304,0,-0.7071067690849304,0.7071067690849304,0,-0.7071067690849304,0.9660236835479736,0,-0.2584533989429474,0.9660236835479736,0,-0.2584533989429474,0.9660236835479736,0,-0.2584533989429474,0.9660236835479736,0,-0.2584533989429474,0.9660236835479736,0,-0.2584533989429474,0.9660236835479736,0,-0.2584533989429474,0.2584533989429474,0,0.9660236835479736,0.2584533989429474,0,0.9660236835479736,0.2584533989429474,0,0.9660236835479736,0.2584533989429474,0,0.9660236835479736,0.2584533989429474,0,0.9660236835479736,0.2584533989429474,0,0.9660236835479736,0.7071067690849304,0,0.7071067690849304,0.7071067690849304,0,0.7071067690849304,0.7071067690849304,0,0.7071067690849304,0.7071067690849304,0,0.7071067690849304,0.7071067690849304,0,0.7071067690849304,0.7071067690849304,0,0.7071067690849304,0.9660236835479736,0,0.2584533989429474,0.9660236835479736,0,0.2584533989429474,0.9660236835479736,0,0.2584533989429474,0.9660236835479736,0,0.2584533989429474,0.9660236835479736,0,0.2584533989429474,0.9660236835479736,0,0.2584533989429474,0.2584533989429474,-0.9660236835479736,0,0.2584533989429474,-0.9660236835479736,0,0.2584533989429474,-0.9660236835479736,0,0.2584533989429474,-0.9660236835479736,0,0.2584533989429474,-0.9660236835479736,0,0.2584533989429474,-0.9660236835479736,0,0.7071067690849304,-0.7071067690849304,0,0.7071067690849304,-0.7071067690849304,0,0.7071067690849304,-0.7071067690849304,0,0.7071067690849304,-0.7071067690849304,0,0.7071067690849304,-0.7071067690849304,0,0.7071067690849304,-0.7071067690849304,0,0.9660236835479736,-0.2584533989429474,0,0.9660236835479736,-0.2584533989429474,0,0.9660236835479736,-0.2584533989429474,0,0.9660236835479736,-0.2584533989429474,0,0.9660236835479736,-0.2584533989429474,0,0.9660236835479736,-0.2584533989429474,0,0,-0.2584533989429474,-0.9660236835479736,0,-0.2584533989429474,-0.9660236835479736,0,-0.2584533989429474,-0.9660236835479736,0,-0.2584533989429474,-0.9660236835479736,0,-0.2584533989429474,-0.9660236835479736,0,-0.2584533989429474,-0.9660236835479736,0,-0.7071067690849304,-0.7071067690849304,0,-0.7071067690849304,-0.7071067690849304,0,-0.7071067690849304,-0.7071067690849304,0,-0.7071067690849304,-0.7071067690849304,0,-0.7071067690849304,-0.7071067690849304,0,-0.7071067690849304,-0.7071067690849304,0,-0.9660236835479736,-0.2584533989429474,0,-0.9660236835479736,-0.2584533989429474,0,-0.9660236835479736,-0.2584533989429474,0,-0.9660236835479736,-0.2584533989429474,0,-0.9660236835479736,-0.2584533989429474,0,-0.9660236835479736,-0.2584533989429474,0,-0.2584533989429474,0.9660236835479736,0,-0.2584533989429474,0.9660236835479736,0,-0.2584533989429474,0.9660236835479736,0,-0.2584533989429474,0.9660236835479736,0,-0.2584533989429474,0.9660236835479736,0,-0.2584533989429474,0.9660236835479736,0,-0.7071067690849304,0.7071067690849304,0,-0.7071067690849304,0.7071067690849304,0,-0.7071067690849304,0.7071067690849304,0,-0.7071067690849304,0.7071067690849304,0,-0.7071067690849304,0.7071067690849304,0,-0.7071067690849304,0.7071067690849304,0,-0.9660236835479736,0.2584533989429474,0,-0.9660236835479736,0.2584533989429474,0,-0.9660236835479736,0.2584533989429474,0,-0.9660236835479736,0.2584533989429474,0,-0.9660236835479736,0.2584533989429474,0,-0.9660236835479736,0.2584533989429474,0,0,-1,0,0,-1,0,0,-1,0,0,-1,0,0,-1,0,0,-1,-1,0,0,-1,0,0,-1,0,0,-1,0,0,-1,0,0,-1,0,0,0,-1,0,0,-1,0,0,-1,0,0,-1,0,0,-1,0,0,-1,0,0,0,1,0,0,1,0,0,1,0,0,1,0,0,1,0,0,1,0,1,0,0,1,0,0,1,0,0,1,0,0,1,0,0,1,0,1,0,0,1,0,0,1,0,0,1,0,0,1,0,0,1,0,0],3));return g;})(),rod=new T.CylinderGeometry(1,1,1,16);
  const m=new Map();
  function mat(color){
    if(!m.has(color))m.set(color,new T.MeshStandardMaterial({color,roughness:.72,side:T.DoubleSide}));
    return m.get(color);
  }
  function part(parent,shape,color,x,y,z,w,h,d){
    const o=new T.Mesh(shape,mat(color));o.position.set(x,y,z);o.scale.set(w,h,d);parent.add(o);return o;
  }
  function bin(parent,color,x,y,z,w,h,d){return part(parent,cube,color,x,y,z,w,h,d)}
  function bar(parent,color,start,end,r){
    const c=start.clone().lerp(end,.5),o=part(parent,rod,color,c.x,c.y,c.z,r,start.distanceTo(end),r);
    o.quaternion.setFromUnitVectors(up,end.clone().sub(start).normalize());return o;
  }
  function parasol(i){
    const grip=new T.Group(),canopy=new T.Group();grip.add(canopy);
    const colors=[0x1e485d,0xa0464b,0x647888,0x465740,0x733d50,0x96713b,0x2a3643];
    const color=i===16?0xb52e43:i===18?0x428a91:colors[(i*3+1)%7];
    bar(grip,0x686663,vec(0,-.085,0),vec(0,.973,0),.009);
    bar(grip,0x302724,vec(0,-.14,0),vec(0,.07,0),.021);
    bar(grip,0x242325,vec(0,.946,0),vec(0,.993,0),.015);
    canopy.position.y=.95;
    const pos=[],idx=[],rings=6,segments=40,r=.594+(i%4)*.022;
    for(let k=0;k<=rings;k++)for(let j=0;j<=segments;j++){
      const a=j*Math.PI*2/segments,t=k/rings,b=Math.sin(Math.PI*(j%5)/5);
      const radius=t*r*(1-.053*b*t);
      pos.push(radius*Math.sin(a),-.248*t*t-.024*t+.016*b*t,radius*Math.cos(a));
      const u=k*(segments+1)+j;
      if(k&&j)idx.push(u-42,u-1,u,u-42,u,u-41);
    }
    const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setIndex(idx);g.computeVertexNormals();
    const cloth=new T.Mesh(g,mat(color));cloth.material.emissive.setHex(color);cloth.material.emissiveIntensity=.015;canopy.add(cloth);
    const wires=[];
    for(let j=0;j<8;j++){
      const at=t=>vec(r*t*Math.sin(j*Math.PI/4),-.248*t*t-.024*t-.008,r*t*Math.cos(j*Math.PI/4));
      for(let k=0;k<4;k++)wires.push(...at(k/4).toArray(),...at((k+1)/4).toArray());
      wires.push(0,-.23,0,...at(.61).toArray(),...at(1).toArray(),...vec(r*Math.sin((j+1)*Math.PI/4),-.278,r*Math.cos((j+1)*Math.PI/4)).toArray());
    }
    const ribs=new T.BufferGeometry();ribs.setAttribute('position',new T.Float32BufferAttribute(wires,3));
    canopy.add(new T.LineSegments(ribs,new T.LineBasicMaterial({color:0x302829})));
    crowd.add(grip);grip.visible=false;
    return {grip,canopy,r};
  }
  function attach(a,spec){
    a.spec=spec;
    const bone=name=>a.source.getObjectByName('Bip01_'+name);
    a.anatomy={};
    for(const k of ['Spine1','Head','Pelvis','L_UpperArm','R_UpperArm','L_Forearm','R_Forearm','L_Hand','R_Hand','R_Finger2','L_Finger2'])a.anatomy[k]=bone(k);
    a.restore=[];
    a.pose=0;a.gaze=0;a.nod=0;
    if([0,1,4,5,6,7,8,9,11,13,14,15,16,18,25,27,28,30,31,32,33].includes(a.index))a.umbrella=parasol(a.index);
    if(spec.bag){
      const bag=a.bag=new T.Group();crowd.add(bag);
      const shade=[0xae723e,0x6a8575,0x923533,0xd7ba83][a.index%4];
      bin(bag,shade,0,-.23,0,.135,.235,.266);
      bin(bag,0x4f3427,0,-.111,0,.114,.008,.244);
      for(const side of [-1,1])for(const k of [-1,1])bar(bag,0x775238,vec(side*.049,-.126,k*.091),vec(0,0,k*.019),.006);
      bin(bag,0xf0d6a3,0,-.272,0,.137,.021,.268);
      bin(bag,0xf0d6a3,0,-.219,0,.137,.059,.059);
    }
    if(spec.phone){
      a.phone=new T.Group();crowd.add(a.phone);
      bin(a.phone,0x181b1e,0,0,0,.077,.145,.011);
      bin(a.phone,0x7c979c,0,0,-.006,.067,.128,.003);
      bin(a.phone,0x445052,-.019,.046,.007,.024,.036,.005);
    }
  }
  function restore(a){for(const [b,q] of a.restore)b.quaternion.copy(q);a.restore.length=0}
  function pose(a,t,rain){
    const {spec:s,anatomy:b,root}=a, angle=root.rotation.y;
    const weight=(a.refuge?.weight??1)*(1-T.MathUtils.smoothstep(rain,.025,.46));
    const open=T.MathUtils.smoothstep(rain,.05+a.phase*.45,.59+a.phase*.38);
    a.pose=s.dance?weight:0;a.open=a.umbrella?open:0;
    const remember=o=>a.restore.push([o,o.quaternion.clone()]);
    const aim=(name,end,x,y,z,k)=>{
      const o=b[name];remember(o);
      const inv=o.parent.getWorldQuaternion(new T.Quaternion()).invert();
      const from=b[end].position.clone().normalize().applyQuaternion(o.quaternion);
      const dir=vec(x,y,z).normalize().applyAxisAngle(up,angle).applyQuaternion(inv);
      const target=new T.Quaternion().setFromUnitVectors(from,dir).multiply(o.quaternion);
      o.quaternion.slerp(target,k);
    };
    const lean=(bone,axis,value)=>{
      remember(bone);const q=bone.parent.getWorldQuaternion(new T.Quaternion()).invert();
      bone.quaternion.premultiply(new T.Quaternion().setFromAxisAngle(axis.applyAxisAngle(up,angle).applyQuaternion(q),value));
    };
    if((s.seat||s.shop||s.dance||s.greet||a.curve)&&!s.phone){
      lean(b.Head,up.clone(),Math.sin(t*.83+a.phase*19)*(s.seat?.39:a.curve?.105:.15));
      if(s.shop)lean(b.Spine1,vec(1,0,0),.21+.12*Math.cos(t*1.29));
    }
    if(a.waiting||s.dance||s.circle){
      lean(b.Head,up.clone(),a.gaze||0);
      lean(b.Head,vec(1,0,0),a.nod||0);
      if(a.waiting){
        lean(b.Spine1,up.clone(),a.gaze*.33);
        lean(b.Spine1,vec(1,0,0),a.waiting.phone*.115);
      }
    }
    if(s.dance&&a.refuge?.wet&&a.refuge.at>6&&a.speed===0){
      lean(b.Spine1,vec(0,0,1),Math.sin(t*.86+a.phase*11)*.054);
    }
    const phase=t*1.96+(a.phase-.35)*.45;
    if(s.dance&&weight>.001){
      lean(b.Spine1,vec(0,0,1),.125*Math.sin(phase)*weight);
      lean(b.Spine1,vec(0,1,0),.27*Math.cos(phase*.5)*weight);
    }
    for(const side of ['L','R']){
      const arm=side+'_UpperArm',fore=side+'_Forearm',hand=side+'_Hand';
      const sign=Math.sign(root.worldToLocal(b[arm].getWorldPosition(vec())).x)||1;
      if(s.dance&&weight>.001){
        const lift=.44+.46*Math.sin(phase+sign*.73)+.12*Math.sin(phase*.5),reach=.45+.4*Math.sin(phase*.5+sign*.69);
        const theta=.47+1.7*lift;
        aim(arm,fore,sign*Math.sin(theta)*(1-.66*reach),-Math.cos(theta),.18+reach*.64,weight);
        aim(fore,hand,sign*(.29-.7*reach),-.66+lift*1.83,.71,weight);
      }
      if(side==='R'&&s.shop){
        const bend=.39+.29*Math.sin(t*1.29);
        aim(arm,fore,sign*.22,-.89,bend,.91);
        aim(fore,hand,-sign*.15,-.59,.48+bend,.90);
      }
      if(side==='R'&&a.open>0){
        const k=Math.min(1,open*2);
        aim(arm,fore,sign*.36,-.91,.3,k);
        aim(fore,hand,-sign*.24,.54,.83,k);
      }
      if(side==='L'&&a.waiting){
        const f=a.waiting.phone;
        aim(arm,fore,sign*.29,-.95,.06+.49*f,.99);
        aim(fore,hand,sign*(.04-.54*f),-.95+1.66*f,.21+.54*f,.99);
      }
      if(side==='L'&&a.bag){
        aim(arm,fore,sign*.32,-1,-.07+.16*Math.sin(t*4.4),.87);
        aim(fore,hand,sign*.09,-.94,.25+.13*Math.cos(t*4.4),.94);
      }
    }
  }
  function place(a,t,range){
    const b=a.anatomy,r=a.root.rotation.y;
    function palm(side){
      const p=b[side+'_Hand'].getWorldPosition(vec());
      return b[side+'_Finger2']?p.lerp(b[side+'_Finger2'].getWorldPosition(vec()),.85):p;
    }
    if(a.bag){
      a.bag.position.copy(palm('L'));a.bag.rotation.set(.069*Math.cos(t*4.4),r,.035,'YXZ');
    }
    if(a.phone){
      const p=palm(a.spec.wait?'L':'R'),l=palm('L');a.phone.position.copy(p).add(vec(.012,.046,.027).applyAxisAngle(up,r));
      a.phone.rotation.set(-.56,r,0,'YXZ');
      if(a.waiting){
        const f=a.waiting.phone;
        a.phone.position.copy(p).add(vec(-.005,.027*f,.024).applyAxisAngle(up,r));
        a.phone.rotation.set(-.53*f,r+1.46*(1-f),-.43*(1-f),'YXZ');
      }
    }
    if(a.umbrella&&a.open>.001){
      const {grip,canopy,r:radius}=a.umbrella,k=a.open;
      grip.visible=true;grip.position.copy(palm('R'));
      const head=b.Head.getWorldPosition(vec()).sub(grip.position);
      grip.quaternion.setFromUnitVectors(up,vec(head.x*.68,.94,head.z*.55).normalize());
      grip.scale.setScalar(Math.min(1,k*2.4));
      const spread=T.MathUtils.smoothstep(k,.28,.98);
      canopy.scale.set(.045+.955*spread,2.6-1.6*spread,.045+.955*spread);
      if(range<22&&spread>.32){
        const c=canopy.getWorldPosition(vec());scene.userData.cover.push({x:c.x,y:c.y,z:c.z,r2:(spread*radius)**2});
      }
    }
  }
  return correctHandGrip({attach,restore,pose,place},T);
}
﻿function correctHandGrip(kit,T){
 const enabled=()=>globalThis.handGripCorrection!==false;
 const axis=new T.Vector3(0,0,1),v=new T.Vector3();
 function bones(a,side){return Array.from({length:5},(_,i)=>['','1','2'].map(s=>a.source.getObjectByName('Bip01_'+side+'_Finger'+i+s)));}
 function curl(a,side,type){
  for(let i=0;i<5;i++)for(let j=0;j<3;j++){
   const b=a.gripBones[side][i][j];if(!b)continue;
   a.restore.push([b,b.quaternion.clone()]);
   const angle=i===0?[.10,.30,.22][j]:type==='bag'?[.50,1.00,.65][j]:[.12,.50,.36][j];
   b.quaternion.copy(a.gripBind.get(b)).multiply(new T.Quaternion().setFromAxisAngle(axis,angle));
  }
 }
 return {
 attach(a,spec){kit.attach(a,spec);a.gripBones={L:bones(a,'L'),R:bones(a,'R')};a.gripBind=new Map();
  for(const f of Object.values(a.gripBones))for(const chain of f)for(const b of chain)if(b)a.gripBind.set(b,b.quaternion.clone());

 },
 restore:kit.restore,
 pose(a,t,rain){kit.pose(a,t,rain);if(!enabled())return;if(a.bag)curl(a,'L','bag');},
 place(a,t,range){kit.place(a,t,range);if(!enabled())return;
  if(a.bag){const chain=a.gripBones.L[2];if(chain[1]&&chain[2])a.bag.position.copy(chain[1].getWorldPosition(new T.Vector3()).lerp(chain[2].getWorldPosition(v),.55)).add(new T.Vector3(0,-.007,0));}
  if(a.phone){
   // Keep animated fingers and move plate sideways to meet the fingertips at the edge.
   const side=a.spec.wait?'L':'R';
   a.phone.position.add(new T.Vector3(side==='R'?-.020:.020,0,.002).applyQuaternion(a.phone.quaternion));
   a.phone.updateMatrixWorld(true);
  }
 }
 };
}


globalThis.buildPeople=buildPeople;
})();


