
import { Component } from '@angular/core';
import { PessoaService } from '../../services/pessoa/pessoa/pessoa-service';
import { Pessoa } from '../../models/pessoa';
import { Router, RouterLink } from '@angular/router';


@Component({
  selector: 'app-consulta',
  imports: [RouterLink],
  templateUrl: './consulta.html',
  styleUrl: './consulta.css',
})
export class Consulta{

  constructor(private router: Router, private pessoaService: PessoaService) { }

  listaPessoa() {
    return this.pessoaService.listar()
  }

  exluir(pObjPessoa: Pessoa) {
    if (confirm("Tem certeza que deseja Excluir a Pessoa?")) {
      this.pessoaService.excluir(Number(pObjPessoa.id))
    }

    this.listaPessoa()
  }

  buscarPorId(pObjPessoa: Pessoa) {
this.router.navigate(['/cadastropessoa', pObjPessoa.id])  }



}


