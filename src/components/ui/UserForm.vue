<template>
  <div class="container mt-5">
    <div class="row">
      <div class="col-md-8 offset-md-2">
        <h1 class="text-center">User Information Form</h1>

        <!-- 自定义校验（去掉原生 required/minlength） -->
        <form class="needs-validation" novalidate @submit.prevent="submitForm">
          <!-- 用户名 / 密码 -->
          <div class="row mb-3">
            <!-- Username -->
            <div class="col-md-6 col-sm-6">
              <label for="username" class="form-label">Username</label>
              <input
                id="username"
                type="text"
                :class="['form-control', { 'is-invalid': !!errors.username }]"
                v-model="formData.username"
                @blur="validateName(true)"
                @input="validateName(false)"
                aria-describedby="usernameHelp"
              />
              <div id="usernameHelp" class="form-text">At least 3 characters.</div>
              <div class="invalid-feedback">{{ errors.username }}</div>
            </div>

            <!-- Password（复杂规则） -->
            <div class="col-md-6 col-sm-6">
              <label for="password" class="form-label">Password</label>
              <input
                id="password"
                type="password"
                :class="['form-control', { 'is-invalid': !!errors.password }]"
                v-model="formData.password"
                @blur="validatePassword(true)"
                @input="validatePassword(false)"
                aria-describedby="passwordHelp"
              />
              <div id="passwordHelp" class="form-text">
                ≥8 chars, include upper, lower, number, special.
              </div>
              <div class="invalid-feedback">{{ errors.password }}</div>
            </div>
          </div>

          <!-- Resident / Gender -->
          <div class="row mb-3">
            <div class="col-md-6 col-sm-6">
              <div class="form-check">
                <input
                  id="isAustralian"
                  class="form-check-input"
                  type="checkbox"
                  v-model="formData.isAustralian"
                  @change="validateResident(true)"
                />
                <label class="form-check-label" for="isAustralian">
                  Australian Resident?
                </label>
              </div>
              <div v-if="errors.resident" class="text-danger mt-1">{{ errors.resident }}</div>
            </div>

            <div class="col-md-6 col-sm-6">
              <label for="gender" class="form-label">Gender</label>
              <select
                id="gender"
                :class="['form-select', { 'is-invalid': !!errors.gender }]"
                v-model="formData.gender"
                @blur="validateGender(true)"
                @change="validateGender(true)"
              >
                <option value="">Select…</option>
                <option value="male">Male</option>
                <option value="female">Female</option>
                <option value="other">Other</option>
              </select>
              <div class="invalid-feedback">{{ errors.gender }}</div>
            </div>
          </div>

          <!-- Reason -->
          <div class="mb-3">
            <label for="reason" class="form-label">Reason for joining</label>
            <textarea
              id="reason"
              rows="3"
              :class="['form-control', { 'is-invalid': !!errors.reason }]"
              v-model="formData.reason"
              @blur="validateReason(true)"
              @input="validateReason(false)"
              aria-describedby="reasonHelp"
            ></textarea>
            <div id="reasonHelp" class="form-text">Tell us more (min 10 characters).</div>
            <div class="invalid-feedback">{{ errors.reason }}</div>
          </div>

          <div class="text-center">
            <button type="submit" class="btn btn-primary me-2">Submit</button>
            <button type="button" class="btn btn-secondary" @click="clearForm">Clear</button>
          </div>
        </form>

        <!-- PrimeVue DataTable：显示用户记录 -->
        <div class="mt-5">
          <DataTable
            :value="submittedCards"
            dataKey="__rowid"
            paginator
            :rows="5"
            stripedRows
            removableSort
            tableStyle="min-width: 64rem"
            :pt="{
              table: { style: 'width:100%' }
            }"
          >
            <Column field="username" header="Username" sortable></Column>
            <Column field="password" header="Password"></Column>
            <Column header="Australian Resident" sortable
              :body="resBody"
              :sortField="'isAustralian'"
            ></Column>
            <Column field="gender" header="Gender" sortable></Column>
            <Column field="reason" header="Reason" style="max-width: 24rem"></Column>
          </DataTable>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

// PrimeVue 组件（局部注册）
import DataTable from 'primevue/datatable'
import Column from 'primevue/column'

/** 表单数据 */
const formData = ref({
  username: '',
  password: '',
  isAustralian: false,
  reason: '',
  gender: ''
})

/** 错误提示（null 表示无错误） */
const errors = ref({
  username: null,
  password: null,
  resident: null,
  gender: null,
  reason: null
})

/** 提交后的数据（渲染到 DataTable） */
const submittedCards = ref([])

// DataTable 自定义列渲染：布尔 → Yes/No
const resBody = (row) => (row.isAustralian ? 'Yes' : 'No')

/* ---------- 校验函数 ---------- */
const validateName = (blur) => {
  const name = formData.value.username?.trim() ?? ''
  if (name.length < 3) {
    if (blur) errors.value.username = 'Name must be at least 3 characters'
  } else {
    errors.value.username = null
  }
}

const validatePassword = (blur) => {
  const password = formData.value.password ?? ''
  const minLength = 8
  const hasUppercase = /[A-Z]/.test(password)
  const hasLowercase = /[a-z]/.test(password)
  const hasNumber = /\d/.test(password)
  const hasSpecialChar = /[!@#$%^&*(),.?":{}|<>]/.test(password)

  if (password.length < minLength) {
    if (blur) errors.value.password = `Password must be at least ${minLength} characters long.`
  } else if (!hasUppercase) {
    if (blur) errors.value.password = 'Password must contain at least one uppercase letter.'
  } else if (!hasLowercase) {
    if (blur) errors.value.password = 'Password must contain at least one lowercase letter.'
  } else if (!hasNumber) {
    if (blur) errors.value.password = 'Password must contain at least one number.'
  } else if (!hasSpecialChar) {
    if (blur) errors.value.password = 'Password must contain at least one special character.'
  } else {
    errors.value.password = null
  }
}

const validateResident = (blur) => {
  if (!formData.value.isAustralian) {
    if (blur) errors.value.resident = 'Please confirm your residency.'
  } else {
    errors.value.resident = null
  }
}

const validateGender = (blur) => {
  if (!formData.value.gender) {
    if (blur) errors.value.gender = 'Please select a gender.'
  } else {
    errors.value.gender = null
  }
}

const validateReason = (blur) => {
  const txt = formData.value.reason?.trim() ?? ''
  if (txt.length < 10) {
    if (blur) errors.value.reason = 'Reason must be at least 10 characters.'
  } else {
    errors.value.reason = null
  }
}

/* ---------- 提交 / 清空 ---------- */
const submitForm = () => {
  // 提交时统一触发严格校验
  validateName(true)
  validatePassword(true)
  validateResident(true)
  validateGender(true)
  validateReason(true)

  // 全部通过才入表
  if (
    !errors.value.username &&
    !errors.value.password &&
    !errors.value.resident &&
    !errors.value.gender &&
    !errors.value.reason
  ) {
    // 给 DataTable 一个行 key（非必需，仅为更稳）
    submittedCards.value.push({
      __rowid: cryptoRandomId(),
      ...formData.value
    })
    clearForm()
  }
}

const clearForm = () => {
  formData.value = {
    username: '',
    password: '',
    isAustralian: false,
    reason: '',
    gender: ''
  }
  errors.value = {
    username: null,
    password: null,
    resident: null,
    gender: null,
    reason: null
  }
}

/** 简单随机 id（避免依赖额外库） */
function cryptoRandomId() {
  return Math.random().toString(36).slice(2) + Date.now().toString(36)
}
</script>
