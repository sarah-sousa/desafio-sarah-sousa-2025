import { AbrigoAnimais } from "./abrigo-animais";

describe('Abrigo de Animais', () => {

  test('Deve rejeitar brinquedo inválido', () => {
    const resultado = new AbrigoAnimais().encontraPessoas('CHINELO,RATO', 'RATO,BOLA', 'Bola');
    expect(resultado.erro).toBe('Brinquedo inválido');
    expect(resultado.lista).toBeFalsy();
  });

  test('Deve rejeitar brinquedos duplicados', () => {
    const resultado = new AbrigoAnimais().encontraPessoas('RATO,RATO,BOLA', 'RATO,NOVELO', 'Rex');
    expect(resultado.erro).toBe('Brinquedo inválido');
    expect(resultado.lista).toBeFalsy();
  });

  test('Deve aplicar: se ambas podem, ninguém fica', () => {
    const resultado = new AbrigoAnimais().encontraPessoas('RATO,BOLA', 'RATO,BOLA', 'Rex');
    expect(resultado.lista[0]).toBe('Rex - abrigo');
    expect(resultado.erro).toBeFalsy();
  });

  test('Deve rejeitar animal inválido', () => {
    const resultado = new AbrigoAnimais().encontraPessoas('CAIXA,RATO', 'RATO,BOLA', 'Lulu');
    expect(resultado.erro).toBe('Animal inválido');
    expect(resultado.lista).toBeFalsy();
  });

  
  test('Deve rejeitar animais duplicados', () => {
    const resultado = new AbrigoAnimais().encontraPessoas('RATO,BOLA', 'RATO,NOVELO', 'Rex,Rex');
    expect(resultado.erro).toBe('Animal inválido');
    expect(resultado.lista).toBeFalsy();
  });

  test('Deve encontrar pessoa para um animal', () => {
    const resultado = new AbrigoAnimais().encontraPessoas(
      'RATO,BOLA', 'RATO,NOVELO', 'Rex,Fofo');
      expect(resultado.lista[0]).toBe('Fofo - abrigo');
      expect(resultado.lista[1]).toBe('Rex - pessoa 1');
      expect(resultado.lista.length).toBe(2);
      expect(resultado.erro).toBeFalsy();
  });

  test('Deve aplicar limite de 3 animais por pessoa', () => {
    const resultado = new AbrigoAnimais().encontraPessoas(
      'RATO,BOLA,LASER,CAIXA,NOVELO', 
      'RATO,BOLA,LASER,CAIXA,NOVELO', 
      'Rex,Mimi,Fofo,Zero,Bola,Bebe'
    );
    const pessoas1 = resultado.lista.filter((item) => {
      return item.includes('pessoa 1')
    }).length;
    const pessoas2 = resultado.lista.filter((item) => { 
      return item.includes('pessoa 2')
    }).length;
    expect(pessoas1).toBeLessThanOrEqual(3);
    expect(pessoas2).toBeLessThanOrEqual(3);
    expect(resultado.erro).toBeFalsy();
  });

  test('Deve encontrar pessoa para um animal intercalando brinquedos', () => {
    const resultado = new AbrigoAnimais().encontraPessoas('BOLA,LASER',
      'BOLA,NOVELO,RATO,LASER', 'Mimi,Fofo,Rex,Bola');

      expect(resultado.lista[0]).toBe('Bola - abrigo');
      expect(resultado.lista[1]).toBe('Fofo - pessoa 2');
      expect(resultado.lista[2]).toBe('Mimi - abrigo');
      expect(resultado.lista[3]).toBe('Rex - abrigo');
      expect(resultado.lista.length).toBe(4);
      expect(resultado.erro).toBeFalsy();
  });

  test('Deve aplicar regra do Loco', () => {
    const resultado = new AbrigoAnimais().encontraPessoas('SKATE,RATO', 'SKATE,RATO', 'Loco');
    expect(resultado.lista[0]).toBe('Loco - abrigo');
    expect(resultado.erro).toBeFalsy();
  });

  test('Deve permitir Loco com companhia', () => {
    const resultado = new AbrigoAnimais().encontraPessoas('SKATE,RATO', 'RATO,BOLA', 'Loco,Rex');
    expect(resultado.lista[0]).toBe('Loco - pessoa 1');
    expect(resultado.lista[1]).toBe('Rex - pessoa 2');
    expect(resultado.erro).toBeFalsy();
  });

  test('Deve permitir Loco sem ordem específica dos brinquedos', () => {
    const resultado = new AbrigoAnimais().encontraPessoas(
      'RATO,SKATE', 
      'SKATE,RATO', 
      'Loco,Rex'
    );
    expect(resultado.lista[0]).toBe('Loco - abrigo');
    expect(resultado.lista[1]).toBe('Rex - abrigo');
    expect(resultado.erro).toBeFalsy();
  });

  test('Deve aplicar gatos não dividem brinquedos', () => {
    const resultado = new AbrigoAnimais().encontraPessoas(
      'BOLA,LASER,RATO', 
      'BOLA,LASER,RATO', 
      'Mimi,Fofo'
    );
    const gatos = resultado.lista.filter((item) => {
      return item.includes('Mimi') || item.includes('Fofo')
    });
    expect(gatos.length).toBe(2);
    expect(resultado.erro).toBeFalsy();
  });
});
