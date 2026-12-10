import DeploymentInfo from '../components/DeploymentInfo';

export default function Deployment() {
  return (
    <section className="shell section page-section">
      <div className="section-heading">
        <div>
          <p className="eyebrow">RELEASE DETAILS</p>
          <h1>Deployment information</h1>
          <p className="intro">See which release and environment were configured when this build was created.</p>
        </div>
      </div>
      <DeploymentInfo />
    </section>
  );
}
