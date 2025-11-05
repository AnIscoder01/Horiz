import { Routes } from '@angular/router';
import { LoginComponent } from './auth/login/login.component';
import { RegisterComponent } from './auth/register/register.component';
import { ContactComponent } from './components/pages/contact/contact.component';
import { DashboardComponent } from './components/commun/dashboard/dashboard.component';
import { ProfileComponent } from './components/commun/profile/profile.component';
import { PatientComponent } from './components/admin/patient/patient.component';
import { MedecinComponent } from './components/admin/medecin/medecin.component';
import { RendezvousComponent } from './components/admin/rendezvous/rendezvous.component';
import { AcceuilComponent } from './components/pages/acceuil/acceuil.component';
import { PrendrendezvousComponent } from './components/patient/prendrendezvous/prendrendezvous.component';
import { OrdonanceComponent } from './components/patient/ordonance/ordonance.component';
import { LsitrendezvousComponent } from './components/patient/lsitrendezvous/lsitrendezvous.component';
import { CertificationComponent } from './components/patient/certification/certification.component';
import { ConsultationComponent } from './components/medecin/consultation/consultation.component';
import { ListrendezvousComponent } from './components/medecin/listrendezvous/listrendezvous.component';
import { ListcontactComponent } from './components/admin/listcontact/listcontact.component';

export const routes: Routes = [
    {path: '', redirectTo: 'Accueil', pathMatch: 'full'},
    {path: 'login', component:LoginComponent},
    {path: 'Accueil', component:AcceuilComponent},

    {path: 'register', component:RegisterComponent},
    {path: 'contact', component:ContactComponent},
    {
        path: 'dashboard',
        component: DashboardComponent,
        children: [
          { path: 'profile', component: ProfileComponent },
          { path: 'patients', component: PatientComponent },
          { path: 'medecins', component: MedecinComponent },
          { path: 'rendezvous', component: RendezvousComponent },
          { path: 'prendrendezvous', component: PrendrendezvousComponent },
          { path: 'ordonance', component: OrdonanceComponent },
          { path: 'rendezvouspatient', component: LsitrendezvousComponent },
          { path: 'certif', component: CertificationComponent },
          { path: 'consultation', component: ConsultationComponent },
          { path: 'medicament', component: ListrendezvousComponent },
          { path: 'contacts', component: ListcontactComponent },


          { path: '', redirectTo: 'profile', pathMatch: 'full' }
        ]
      },
      { path: '**', redirectTo: 'login' }

];
