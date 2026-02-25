import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {AlumCom} from './alum-com/alum-com';
import {Alumno} from './alumno.model';
import {Servicio} from './servicio';
import {FormsModule} from '@angular/forms';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, AlumCom, FormsModule, RouterOutlet ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('Repaso1');

  TextoRamdom = '';

  constructor(private servicio: Servicio) {
  }

  alumnoMes = "Nadie";

  //Creamos un array de alunos.
  alumnos = [
    {
      nombre: "Izan",
      nivelTocarHuevos: "Medio"
    },
    {
      nombre: "Fran",
      nivelTocarHuevos: "Alto"
    },
    {
      nombre: "jordi",
      nivelTocarHuevos: "Alto"
    },
    {
      nombre: "Angel M",
      nivelTocarHuevos: "Nulo"
    }
  ]

  //cramos la funcion para obetener el alumno votado
  obtenerAlumnoVotado(alumno:Alumno){
    this.alumnoMes = alumno.nombre;
    this.servicio.generarAleta();
  }

}
