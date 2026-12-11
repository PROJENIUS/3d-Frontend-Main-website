/**
 * FILE: PhotoTo3DPage.jsx
 * PATH: ProJenius-3D-Website-Frontend/src/pages/PhotoTo3D/PhotoTo3DPage.jsx
 * PROJECT: ProJenius 3D Printing
 * PURPOSE: PhotoTo3D page or management screen.
 * EXPORTS/DECLARATIONS: PhotoTo3DPage
 * IMPORTS: ../../components/PhotoTo3D/PhotoTo3DForm/PhotoTo3DForm, ../../components/PhotoTo3D/PhotoTo3DHero/PhotoTo3DHero
 * HOOKS: None detected by static scan.
 * API PATH LITERALS: No literal /api path detected; dynamic endpoint construction may still exist.
 * NOTES: Generated documentation header proposal; verify before inserting. No application logic is changed.
 */
import PhotoTo3DForm from "../../components/PhotoTo3D/PhotoTo3DForm/PhotoTo3DForm";
import PhotoTo3DHero from "../../components/PhotoTo3D/PhotoTo3DHero/PhotoTo3DHero";

export default function PhotoTo3DPage() {
  return (
    <>
      <PhotoTo3DHero />
      <PhotoTo3DForm />
    </>
  );
}