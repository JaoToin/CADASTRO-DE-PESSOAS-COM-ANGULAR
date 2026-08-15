import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { PessoaService } from '../../services/pessoa/pessoa/pessoa-service';
import { Pessoa } from '../../models/pessoa';
import { ActivatedRoute } from '@angular/router';
import { UfMunicipioService } from '../../services/uf-muni/uf-municipio-service';
import { UF } from '../../models/uf';
import { Municipio } from '../../models/muni';
import { RouterLink } from '@angular/router';


@Component({
  selector: 'app-cadastro-pessoa>',
  imports: [FormsModule, RouterLink],
  templateUrl: './cadastro-pessoa.html',
  styleUrl: './cadastro-pessoa.css',
})
export class CadastroPessoa {
  nome = ''
  email = ''
  cpf = ''
  dataNascimento = ''
  uf = '';
  municipio = ''
  ufs: UF[] = []
  mu: Municipio[] = [];

  idPessoaEdit = 0 //ARMENGUE LEGAL
  edit = false

  constructor(private route: ActivatedRoute,
    private pessoaService: PessoaService,
    private ufMunicipioService: UfMunicipioService
  ) { }

  limpaAtributos() {
    this.nome = ''
    this.email = ''
    this.cpf = ''
    this.dataNascimento = ''
    this.uf = '';
    this.municipio = '';
    this.ufs = [];
    this.mu = [];
  }

  carregaAtributos(pessoa: Pessoa) {
    this.nome = String(pessoa.nome)
    this.email = String(pessoa.email)
    this.cpf = String(pessoa.cpf)
    this.dataNascimento = String(pessoa.dataNascimento)
    this.uf = pessoa.uf
    this.municipio = pessoa.municipio
  }

  ngOnInit() {
    const idPessoa = this.route.snapshot.paramMap.get('id')

    this.idPessoaEdit = Number(idPessoa)

    if (idPessoa) {
      this.edit = true

      this.carregarUf()

      //OBSERVABLES
      this.pessoaService.buscarPorId(Number(idPessoa))
        .subscribe(objPessoa => {
          if (!objPessoa) {
            return
          }
          this.carregaAtributos(objPessoa)

        })
    }

    this.carregarUf()
  }

  save() {

    const pessoa = new Pessoa()
    pessoa.nome = this.nome
    pessoa.email = this.email
    pessoa.cpf = this.cpf
    pessoa.dataNascimento = this.dataNascimento
    pessoa.uf = this.uf
    pessoa.municipio = this.municipio

    console.log(pessoa.nome, ' UF: ', pessoa.uf, ' Cidade: ', pessoa.municipio)

    if (this.edit) {
      pessoa.id = this.idPessoaEdit
      this.pessoaService.editar(pessoa)
      this.edit = false
    } else {
      pessoa.id = this.pessoaService.tamanhoArray() + 1, //ARMENGUE PARA GERAR ID

        this.pessoaService.adicionar(
          pessoa
          /*{
          id: this.pessoaService.tamanhoArray() + 1, //ARMENGUE PARA GERAR ID
          nome: this.nome,
          cpf: this.cpf,
          email: this.email,
          dataNascimento: this.dataNascimento
        }*/

        )
    }


    this.limpaAtributos()
  }

  alterar(pessoa: Pessoa) {
    if (confirm("Tem certeza que deseja Excluir a Pessoa?")) {
      this.pessoaService.editar(pessoa)
    }
  }

  carregarUf() {
    //console.time('API - UFs');

    this.ufMunicipioService.listarUF()
      .subscribe({
        next: (dadosUf) => {
          //this.ufs = dadosUf
          this.ufs = [...dadosUf].sort((a, b) => a.nome.localeCompare(b.nome))
          // console.table(this.ufs)

          if (this.uf) {
            this.carregarMunicipios();
          }
        },
        error: (msgErro) => {
          console.log('Erro ao listar UFs: ', msgErro)
        }

      })
  }

  carregarMunicipios() {
    // Se nenhuma UF estiver selecionada,
    // limpa os municípios
    if (!this.uf) {
      this.mu = [];
      this.municipio = '';

      return;
    }

    const objUf = this.ufs.find(elem => elem.sigla === this.uf)

    //this.ufMunicipioService.listarMunicipios(this.uf.sigla)
    this.ufMunicipioService.listarMunicipiosIBGE(Number(objUf?.id))
      .subscribe({
        next: (dados) => {
          this.mu = dados;
          //this.municipio = '';
          // console.table(this.municipios);
        },
        error: (erro) => {
          console.error('Erro ao carregar municípios:', erro);
          this.mu = [];
        }
      });

  }

}
