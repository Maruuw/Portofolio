import CaseStudyView from './CaseStudyView';

const ProjectModal = ({ project, onClose, onSelectProject }) => {
  if (!project) return null;
  return (
    <CaseStudyView
      project={project}
      onClose={onClose}
      onSelectProject={onSelectProject}
    />
  );
};

export default ProjectModal;
