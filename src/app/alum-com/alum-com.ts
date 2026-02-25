import {Component, EventEmitter, Input, input, OnInit, Output} from '@angular/core';
import {Alumno} from '../alumno.model';

@Component({
  selector: 'app-alum-com',
  imports: [],
  //hya que poner el standalone false
  //standalone: false,
  templateUrl: './alum-com.html',
  styleUrl: './alum-com.css',
})
export class AlumCom implements OnInit {
  @Input() alumno:Alumno;
  //Esto es lo que hace que pase por asi decirlo del click la parte baja a la parte alta
  @Output() evento = new EventEmitter<Alumno>;

  constructor() {
  }
  ngOnInit() {}

  //Aqui en el html de alum es para el eveto de click, esto lo hacemos para marcarlo como el alumno del mes.
  votarAlumno(){
    this.evento.emit(this.alumno);
  }


}
