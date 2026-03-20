import React from 'react';

const COMPONENT_TYPES = {
  TEXT_BLOCK: 'text_block',
  IMAGE_BLOCK: 'image_block',
  VIDEO_BLOCK: 'video_block',
  GALLERY: 'gallery',
  BUTTON: 'button',
  BLOG_POST_LIST: 'blog_post_list',
  CONTACT_FORM: 'contact_form'
};

const DraggableComponent = ({ type, label, icon }) => {
  const handleDragStart = (e) => {
    e.dataTransfer.setData('componentType', type);
    e.dataTransfer.effectAllowed = 'copy';
  };

  return (
    <div
      className="draggable-component p-3 mb-2 bg-light border rounded cursor-pointer"
      draggable
      onDragStart={handleDragStart}
      style={{ cursor: 'grab' }}
    >
      <i className={`fas ${icon} me-2`}></i>
      {label}
    </div>
  );
};

const ComponentRenderer = ({ component, onRemove, onUpdate }) => {
  const handleContentChange = (e) => {
    if (onUpdate) {
      onUpdate(component.id, { ...component, content: e.target.value });
    }
  };

  const handleStyleChange = (e) => {
    if (onUpdate) {
      onUpdate(component.id, { ...component, style: { ...component.style, [e.target.name]: e.target.value } });
    }
  };

  switch (component.type) {
    case COMPONENT_TYPES.TEXT_BLOCK:
      return (
        <div className="component-wrapper border p-3 mb-2 position-relative">
          <button className="btn btn-sm btn-danger position-absolute top-0 end-0 m-2" onClick={() => onRemove(component.id)}>
            <i className="fas fa-times"></i>
          </button>
          <textarea
            className="form-control"
            rows="4"
            value={component.content || ''}
            onChange={handleContentChange}
            placeholder="Enter text content..."
          />
          <div className="mt-2">
            <input type="text" name="textAlign" className="form-control form-control-sm" placeholder="Text align (left/center/right)" value={component.style?.textAlign || ''} onChange={handleStyleChange} />
          </div>
        </div>
      );

    case COMPONENT_TYPES.IMAGE_BLOCK:
      return (
        <div className="component-wrapper border p-3 mb-2 position-relative">
          <button className="btn btn-sm btn-danger position-absolute top-0 end-0 m-2" onClick={() => onRemove(component.id)}>
            <i className="fas fa-times"></i>
          </button>
          <input
            type="text"
            className="form-control mb-2"
            value={component.content?.url || ''}
            onChange={(e) => handleContentChange({ target: { value: JSON.stringify({ ...component.content, url: e.target.value }) } })}
            placeholder="Enter image URL..."
          />
          <input
            type="text"
            className="form-control"
            value={component.content?.alt || ''}
            onChange={(e) => handleContentChange({ target: { value: JSON.stringify({ ...component.content, alt: e.target.value }) } })}
            placeholder="Image alt text..."
          />
          {component.content?.url && (
            <img src={component.content.url} alt={component.content.alt} className="img-fluid mt-2" style={{ maxHeight: '200px' }} />
          )}
        </div>
      );

    case COMPONENT_TYPES.VIDEO_BLOCK:
      return (
        <div className="component-wrapper border p-3 mb-2 position-relative">
          <button className="btn btn-sm btn-danger position-absolute top-0 end-0 m-2" onClick={() => onRemove(component.id)}>
            <i className="fas fa-times"></i>
          </button>
          <input
            type="text"
            className="form-control"
            value={component.content || ''}
            onChange={handleContentChange}
            placeholder="Enter video URL (YouTube or Vimeo)..."
          />
          {component.content && (
            <div className="mt-2">
              <small className="text-muted">Video preview not available in editor</small>
            </div>
          )}
        </div>
      );

    case COMPONENT_TYPES.BUTTON:
      return (
        <div className="component-wrapper border p-3 mb-2 position-relative">
          <button className="btn btn-sm btn-danger position-absolute top-0 end-0 m-2" onClick={() => onRemove(component.id)}>
            <i className="fas fa-times"></i>
          </button>
          <input
            type="text"
            className="form-control mb-2"
            value={component.content?.text || ''}
            onChange={(e) => handleContentChange({ target: { value: JSON.stringify({ ...component.content, text: e.target.value }) } })}
            placeholder="Button text..."
          />
          <input
            type="text"
            className="form-control mb-2"
            value={component.content?.url || ''}
            onChange={(e) => handleContentChange({ target: { value: JSON.stringify({ ...component.content, url: e.target.value }) } })}
            placeholder="Button URL..."
          />
          <button className="btn btn-primary">{component.content?.text || 'Button'}</button>
        </div>
      );

    case COMPONENT_TYPES.GALLERY:
      return (
        <div className="component-wrapper border p-3 mb-2 position-relative">
          <button className="btn btn-sm btn-danger position-absolute top-0 end-0 m-2" onClick={() => onRemove(component.id)}>
            <i className="fas fa-times"></i>
          </button>
          <h5>Image Gallery</h5>
          <p className="text-muted">Configure gallery images in page settings</p>
        </div>
      );

    case COMPONENT_TYPES.BLOG_POST_LIST:
      return (
        <div className="component-wrapper border p-3 mb-2 position-relative">
          <button className="btn btn-sm btn-danger position-absolute top-0 end-0 m-2" onClick={() => onRemove(component.id)}>
            <i className="fas fa-times"></i>
          </button>
          <h5>Blog Post List</h5>
          <p className="text-muted">Displays recent blog posts</p>
        </div>
      );

    case COMPONENT_TYPES.CONTACT_FORM:
      return (
        <div className="component-wrapper border p-3 mb-2 position-relative">
          <button className="btn btn-sm btn-danger position-absolute top-0 end-0 m-2" onClick={() => onRemove(component.id)}>
            <i className="fas fa-times"></i>
          </button>
          <h5>Contact Form</h5>
          <form>
            <div className="mb-2">
              <input type="text" className="form-control" placeholder="Name" disabled />
            </div>
            <div className="mb-2">
              <input type="email" className="form-control" placeholder="Email" disabled />
            </div>
            <div className="mb-2">
              <textarea className="form-control" rows="3" placeholder="Message" disabled></textarea>
            </div>
            <button type="button" className="btn btn-primary" disabled>Send Message</button>
          </form>
        </div>
      );

    default:
      return (
        <div className="component-wrapper border p-3 mb-2 position-relative">
          <button className="btn btn-sm btn-danger position-absolute top-0 end-0 m-2" onClick={() => onRemove(component.id)}>
            <i className="fas fa-times"></i>
          </button>
          <p>Unknown component type</p>
        </div>
      );
  }
};

export { DraggableComponent, ComponentRenderer, COMPONENT_TYPES };
export default DraggableComponent;

