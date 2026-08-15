import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Consulta } from "./components/consulta/consulta";
import { CadastroPessoa } from "./components/cadastro-pessoa/cadastro-pessoa";


@Component({
  selector: 'app-root',
  imports: [RouterOutlet,  Consulta, CadastroPessoa],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('Cadastro-Pessoa');
}
