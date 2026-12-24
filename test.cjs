const fs=require('node:fs'),assert=require('node:assert/strict'),vm=require('node:vm');
const src=fs.readFileSync(__dirname+'/Metin-Kontrolu.html','utf8').split('<script>')[1].split('</script>')[0];
new vm.Script(src);
const check=vm.runInNewContext(src.split('const el=')[0]+'\ncompare');
const cases=[
['5 mW','5 MW','','5 mW'],['2,4 ns','2.4 ns','','2,4 ns'],['%25','%35','','%25'],
['[2] [2]','[2]','','[2]'],['(Kaya, 2024)','(Kaya, 2025)','','(Kaya, 2024)'],
['5 kWh','5 kW','','5 kWh'],['10.1234/abc','10.1234/def','','10.1234/abc'],
['azalabilir','azaldı','','azalabilir'],['bazı','tüm','','bazı'],['VGS − VTH','VGS','VGS − VTH','VGS − VTH'],
['-2 V','2 V','','-2 V'],['https://example.org/a','https://example.org/b','','https://example.org/a'],
['Şekil 3','Şekil 3','',null],['Ölçüm 5 mW [1]','5 mW ölçüldü [1]','',null],
['örnek','metin','',null],['0,1 µF','0,1 mF','','0,1 µF']];
for(let [a,b,t,x] of cases){const r=check(a,b,t);assert(x===null?r.length===0:r.some(z=>z[1]===x),JSON.stringify({a,b,r}))}
assert.equal(check('[2] [2]','[2]')[0][2],2);
console.log(cases.length+1+' checks passed');
