import React, { useState } from 'react';
import { DraggableComponent, ComponentRenderer, COMPONENT_TYPES } from './DragDropComponent';

const PageBuilder = ({ pageData, onSave }) => {
  const [components, setComponents] = useState(pageData?.components || []);
  const [previewMode, setPreviewMode] = useState(false);

  const handleDrop = (e) => {
    e.preventDefault();
    const componentType = e.dataTransfer.getData('componentType');
    
    if (componentType) {
      const newComponent = {
        id: Date.now(),
        type: componentType,
        content: '',
        style: {}
      };
      setComponents([...components, newComponent]);
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'copy';
  };

  const handleRemoveComponent = (id) => {
    setComponents(components.filter(c => c.id !== id));
  };

  const handleUpdateComponent = (id, updatedComponent) => {
    setComponents(components.map(c => c.id === id ? updatedComponent : c));
  };

  const handleSave = () => {
    if (onSave) {
      onSave({ components });
    }
  };

  const availableComponents = [
    { type: COMPONENT_TYPES.TEXT_BLOCK, label: 'Text Block', icon: 'fa-align-left' },
    { type: COMPONENT_TYPES.IMAGE_BLOCK, label: 'Image', icon: 'fa-image' },
    { type: COMPONENT_TYPES.VIDEO_BLOCK, label: 'Video', icon: 'fa-video' },
    { type: COMPONENT_TYPES.GALLERY, label: 'Gallery', icon: 'fa-images' },
    { type: COMPONENT_TYPES.BUTTON, label: 'Button', icon: 'fa-mouse-pointer' },
    { type: COMPONENT_TYPES.BLOG_POST_LIST, label: 'Blog Posts', icon: 'fa-list' },
    { type: COMPONENT_TYPES.CONTACT_FORM, label: 'Contact Form', icon: 'fa-envelope' }
  ];

  return (
    <div className="page-builder">
      <div className="row">
        {/* Component Palette */}
        <div className="col-md-3">
          <div className="card">
            <div className="card-header bg-primary text-white">
              <h5 className="mb-0"><i className="fas fa-tools me-2"></i>Components</h5>
            </div>
            <div className="card-body">
              {availableComponents.map((comp) => (
                <DraggableComponent
                  key={comp.type}
                  type={comp.type}
                  label={comp.label}
                  icon={comp.icon}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Canvas */}
        <div className="col-md-9">
          <div className="d-flex justify-content-between align-items-center mb-3">
            <h4>Page Builder</h4>
            <div>
              <button
                className={`btn me-2 ${previewMode ? 'btn-secondary' : 'btn-outline-primary'}`}
                onClick={() => setPreviewMode(!previewMode)}
              >
                <i className={`fas ${previewMode ? 'fa-edit' : 'fa-eye'} me-1`}></i>
                {previewMode ? 'Edit' : 'Preview'}
              </button>
              <button className="btn btn-success" onClick={handleSave}>
                <i className="fas fa-save me-1"></i>Save Page
              </button>
            </div>
          </div>
          
          <div
            className={`builder-canvas border rounded p-4 ${previewMode ? 'preview-mode' : ''}`}
            onDrop={handleDrop}
            onDragOver={handleDragOver}
            style={{ minHeight: '500px', backgroundColor: previewMode ? '#f8f9fa' : '#fff' }}
          >
            {components.length === 0 ? (
              <div className="text-center text-muted py-5">
                <i className="fas fa-hand-pointer fa-3x mb-3"></i>
                <p>Drag and drop components here to build your page</p>
              </div>
            ) : (
              components.map((component) => (
                <ComponentRenderer
                  key={component.id}
                  component={component}
                  onRemove={handleRemoveComponent}
                  onUpdate={handleUpdateComponent}
                />
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PageBuilder;

