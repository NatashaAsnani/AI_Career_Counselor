
document.addEventListener("DOMContentLoaded", function() {
  console.log("=== VIEW HISTORY PAGE LOADED ===");
  
  // Get data from TEMPORARY KEYS (vh_ prefix)
  const vhIndex = localStorage.getItem("vh_index");
  const vhEmail = localStorage.getItem("vh_email");
  
  console.log("vh_index:", vhIndex, "vh_email:", vhEmail);
  
  // If no data, redirect to dashboard
  if (!vhIndex || !vhEmail) {
    console.log("No view history data found, redirecting to dashboard");
    window.location.href = "dashboard.html";
    return;
  }
  
  // Get the report
  const userReportsKey = `reports_${vhEmail}`;
  const allReports = JSON.parse(localStorage.getItem(userReportsKey) || "[]");
  const index = parseInt(vhIndex);
  
  console.log("Total reports found:", allReports.length, "Requested index:", index);
  
  if (index < 0 || index >= allReports.length) {
    console.log("Invalid index, redirecting to dashboard");
    window.location.href = "dashboard.html";
    return;
  }
  
  const useReport = allReports[index];
  console.log("Report loaded:", useReport.name);
  
  // ========== RENDER THE REPORT ==========
  // Render profile summary
  document.getElementById("profileSummary").innerHTML = `
  <p><strong>Name:</strong> ${useReport.name}</p>
  <p><strong>Age:</strong> ${useReport.age || 'Not specified'}</p>
  <p><strong>Education:</strong> ${useReport.education}</p>
  <p><strong>Country:</strong> ${useReport.country}</p>
  <p><strong>Program:</strong> ${useReport.program_type}</p>
  <p><strong>Study Mode:</strong> ${useReport.study_mode}</p>
  <p><strong>Timeline:</strong> ${useReport.timeline}</p>
  ${useReport.city ? `<p><strong>City:</strong> ${useReport.city}</p>` : ''}
  <hr>
  <p><strong>Career Goals:</strong><br>${useReport.career_goals}</p>
  ${useReport.skills ? `<p><strong>Skills:</strong><br>${useReport.skills}</p>` : ''}
  ${useReport.interests ? `<p><strong>Interests:</strong><br>${useReport.interests}</p>` : ''}
  <hr>
  <p><strong>Field:</strong> <span class="badge bg-success p-2">${useReport.category}</span></p>`;
  
  // Render recommendations
  const recs = window.RECOMMENDATIONS[useReport.category] || window.RECOMMENDATIONS["General Counseling"];
  const rl = document.getElementById("recoList");
  rl.innerHTML = "";
  recs.careers.forEach(c => {
    const d = document.createElement("div");
    d.className = "reco-card";
    d.innerHTML = `<strong>${c.title}</strong><div class="small">${c.reason}</div>`;
    rl.appendChild(d);
  });
  
    // Render roadmap PROPERLY
  const rm = document.getElementById("roadmapList");
  rm.innerHTML = "";
  
  // Check roadmap format and display properly
  if (recs.roadmap) {
    // If roadmap is object with steps (new format)
    if (recs.roadmap.steps && Array.isArray(recs.roadmap.steps)) {
      recs.roadmap.steps.forEach((s, index) => {
        const p = document.createElement("div");
        p.className = "mb-2 p-2 bg-light rounded";
        p.innerHTML = `<strong>Step ${index + 1}:</strong> ${s}`;
        if (recs.roadmap.details && recs.roadmap.details[index]) {
          p.innerHTML += `<div class="small text-muted mt-1">${recs.roadmap.details[index]}</div>`;
        }
        if (recs.roadmap.timeline && recs.roadmap.timeline[index]) {
          p.innerHTML += `<div class="small text-primary mt-1"><i class="bi bi-clock"></i> Timeline: ${recs.roadmap.timeline[index]} months</div>`;
        }
        rm.appendChild(p);
      });
    } 
    // If roadmap is simple array (old format)
    else if (Array.isArray(recs.roadmap)) {
      recs.roadmap.forEach((s, index) => {
        const p = document.createElement("div");
        p.className = "mb-2";
        p.innerHTML = `• ${s}`;
        rm.appendChild(p);
      });
    }
  } else {
    rm.innerHTML = `<div class="alert alert-warning">No roadmap available for ${useReport.category}.</div>`;
  }


    // Create chart if available
  if (recs.roadmap && recs.roadmap.steps && recs.roadmap.timeline) {
    // Add chart container to HTML
    const chartContainer = document.createElement('div');
    chartContainer.className = 'mt-4';
    chartContainer.innerHTML = `
      <h5 class="mb-3"><i class="bi bi-graph-up"></i> Career Roadmap Timeline</h5>
      <canvas id="roadmapChart" height="250"></canvas>
    `;
    rm.parentNode.insertBefore(chartContainer, rm.nextSibling);
    
    // Load Chart.js if not loaded
    if (typeof Chart === 'undefined') {
      const script = document.createElement('script');
      script.src = 'https://cdn.jsdelivr.net/npm/chart.js';
      script.onload = function() {
        setTimeout(() => createRoadmapChart(recs.roadmap), 500);
      };
      document.head.appendChild(script);
    } else {
      setTimeout(() => createRoadmapChart(recs.roadmap), 500);
    }
  }
  
  // Add chart function
  function createRoadmapChart(roadmapData) {
    const ctx = document.getElementById('roadmapChart');
    if (!ctx) return;
    
    const steps = roadmapData.steps || [];
    const timeline = roadmapData.timeline || [];
    const details = roadmapData.details || [];
    
    new Chart(ctx, {
      type: 'line',
      data: {
        labels: steps,
        datasets: [{
          label: 'Timeline (Months)',
          data: timeline,
          borderColor: '#007bff',
          backgroundColor: 'rgba(0, 123, 255, 0.1)',
          borderWidth: 2,
          fill: true,
          tension: 0.4
        }]
      },
      options: {
        responsive: true,
        plugins: {
          tooltip: {
            callbacks: {
              label: function(context) {
                const index = context.dataIndex;
                return `Month ${context.raw}: ${details[index] || steps[index]}`;
              }
            }
          }
        },
        scales: {
          y: {
            beginAtZero: true,
            title: { 
              display: true, 
              text: 'Months',
            }
          },
          x: {
            categoryPercentage: 0.6,
            title: { display: true, text: 'Roadmap Steps' }
          }
        }
      }
    });
  }
  
  // Hide save button
  document.getElementById("saveReport").style.display = "none";
  document.getElementById("saveReport").classList.add("d-none");
  
  // Update title
  if (useReport.date) {
    const date = new Date(useReport.date).toLocaleDateString();
    document.querySelector("h4").textContent = `Saved Career Report - ${date}`;
  }
  
  // Store backup for reloads
  localStorage.setItem("last_vh_index", vhIndex);
  localStorage.setItem("last_vh_email", vhEmail);
  
  // On page reload, restore data
  window.addEventListener('pageshow', function(event) {
    if (event.persisted || performance.navigation.type === 1) {
      console.log("Page was reloaded, restoring data");
      
      const lastIndex = localStorage.getItem("last_vh_index");
      const lastEmail = localStorage.getItem("last_vh_email");
      
      if (lastIndex && lastEmail) {
        localStorage.setItem("vh_index", lastIndex);
        localStorage.setItem("vh_email", lastEmail);
      }
    }
  });
  
  // Clear data only when going to dashboard
  document.addEventListener('click', function(e) {
    if (e.target.closest('a[href="dashboard.html"]')) {
      localStorage.removeItem("vh_index");
      localStorage.removeItem("vh_email");
      localStorage.removeItem("last_vh_index");
      localStorage.removeItem("last_vh_email");
    }
  });


    // Handle browser back/forward navigation
  window.addEventListener('popstate', function() {
    const lastIndex = localStorage.getItem("last_vh_index");
    const lastEmail = localStorage.getItem("last_vh_email");
    
    if (lastIndex && lastEmail) {
      localStorage.setItem("vh_index", lastIndex);
      localStorage.setItem("vh_email", lastEmail);
    }
  });
  
  // Don't clear data when page is unloaded (for reloads)
  window.addEventListener('beforeunload', function() {
    // Keep the data for reloads
  });
});


