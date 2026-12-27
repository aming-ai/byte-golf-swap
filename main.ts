f=require('fs');p='/input/';
i=f.readdirSync(p)[0];f.writeFileSync('/output/'+i.slice(0,-2)+"out",(''+f.readFileSync(p+i)).replace(/([^\n])([^\n])/gu,'$2$1'))


