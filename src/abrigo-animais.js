class AbrigoAnimais {

  encontraPessoas(brinquedosPessoa1, brinquedosPessoa2, ordemAnimais) {
    const animais = {
      'Rex': new Animal('cão', 'RATO,BOLA'),
      'Mimi': new Animal('gato', 'BOLA,LASER'),
      'Fofo': new Animal('gato', 'BOLA,RATO,LASER'),
      'Zero': new Animal('gato', 'RATO,BOLA'),
      'Bola': new Animal('cão', 'CAIXA,NOVELO'),
      'Bebe': new Animal('cão', 'LASER,RATO,BOLA'),
      'Loco': new Animal('jabuti', 'SKATE,RATO'), 
    }

    let arrayBrinquedosPessoa1 = brinquedosPessoa1.split(',');
    let arrayBrinquedosPessoa2 = brinquedosPessoa2.split(',');
    let arrayOrdemAnimais = ordemAnimais.split(',');

    let brinquedosValidos = [];
    Object.keys(animais).forEach((chave) => {
      brinquedosValidos = [...brinquedosValidos, ...animais[chave].brinquedos];
    });
    brinquedosValidos = new Set(brinquedosValidos);

    const todosBrinquedos = [...arrayBrinquedosPessoa1, ...arrayBrinquedosPessoa2];
    const temBrinquedoInvalido = todosBrinquedos.some((nome) => {
      return !brinquedosValidos.has(nome)
    });
    if (temBrinquedoInvalido) {
      return { 
        erro: 'Brinquedo inválido' 
      };
    }

    const brinquedosPessoa1Set = new Set(arrayBrinquedosPessoa1);
    const brinquedosPessoa2Set = new Set(arrayBrinquedosPessoa2);
    if (
        brinquedosPessoa1Set.size !== arrayBrinquedosPessoa1.length || 
        brinquedosPessoa2Set.size !== arrayBrinquedosPessoa2.length
    ) {
      return { 
        erro: 'Brinquedo inválido' 
      };
    }

    const nomesValidos = new Set(Object.keys(animais));
    const temAnimalInvalido = arrayOrdemAnimais.some((nome) => {
      return !nomesValidos.has(nome)
    });
    if (temAnimalInvalido) {
      return { 
        erro: 'Animal inválido' 
      };
    }

    const animaisSet = new Set(arrayOrdemAnimais);
    if (animaisSet.size !== arrayOrdemAnimais.length) {
      return { 
        erro: 'Animal inválido' 
      };
    }

    const resultado = [];
    let animaisPessoa1 = 0;
    let animaisPessoa2 = 0;

    for (let nomeAnimal of arrayOrdemAnimais) {
      const animal = animais[nomeAnimal];
      let pessoa1Pode = this.pessoaPodeAdotar(animal, arrayBrinquedosPessoa1, nomeAnimal);
      let pessoa2Pode = this.pessoaPodeAdotar(animal, arrayBrinquedosPessoa2, nomeAnimal);

      if (nomeAnimal === 'Loco') {
        const temOutroAnimal = arrayOrdemAnimais.filter((nome) => {
          return nome !== nomeAnimal && animais[nome].tipo !== 'jabuti'
        }).length > 0;
        
        if (!temOutroAnimal) {
          resultado.push(nomeAnimal + ' - abrigo');
          continue;
        }
      }

      if (pessoa1Pode && pessoa2Pode) {
        resultado.push(nomeAnimal + ' - abrigo');
        continue;
      }

      if (animal.tipo === 'gato') {
        if (pessoa1Pode && animaisPessoa1 < 3) {
          resultado.push(nomeAnimal + ' - pessoa 1');
          animaisPessoa1++;
        } else if (pessoa2Pode && animaisPessoa2 < 3) {
          resultado.push(nomeAnimal + ' - pessoa 2');
          animaisPessoa2++;
        } else {
          resultado.push(nomeAnimal + ' - abrigo');
        }
        continue;
      }

      if (pessoa1Pode && animaisPessoa1 < 3) {
        resultado.push(nomeAnimal + ' - pessoa 1');
        animaisPessoa1++;
      } else if (pessoa2Pode && animaisPessoa2 < 3) {
        resultado.push(nomeAnimal + ' - pessoa 2');
        animaisPessoa2++;
      } else {
        resultado.push(nomeAnimal + ' - abrigo');
      }
    }
    resultado.sort();

    return { 
      lista: resultado 
    };
  }

  pessoaPodeAdotar(animal, brinquedosPessoa, nomeAnimal) {
    if (nomeAnimal === 'Loco') {
      return animal.brinquedos.every((brinquedo) => {
        return brinquedosPessoa.includes(brinquedo)
      });
    }

    let indiceBrinquedo = 0;
    for (let brinquedo of brinquedosPessoa) {
      if (
        indiceBrinquedo < animal.brinquedos.length && 
        brinquedo === animal.brinquedos[indiceBrinquedo]
      ) {
        indiceBrinquedo++;
      }
    }
    return indiceBrinquedo === animal.brinquedos.length;
  }
}

class Animal {
  constructor(tipo, brinquedos) {
    this.tipo = tipo;
    this.brinquedos = brinquedos.split(',');
  }
}

export { AbrigoAnimais as AbrigoAnimais };
